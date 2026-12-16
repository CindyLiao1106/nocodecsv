import { createMcpHandler } from "mcp-handler";
import { z } from "zod";
import { createDeepSeek } from "@ai-sdk/deepseek";
import { generateText } from "ai";
import { extractChartData, cleanAnswer } from "@/lib/ai";
import { buildAnalyzePrompt } from "@/lib/analyze-shared";

/**
 * /api/mcp —— 官方 MCP 端点(Streamable HTTP)
 *
 * 为什么存在:让 AI 助手(ChatGPT / Claude 等)能直接"调用"本站的 CSV 分析能力,
 * 而不是只能描述它。条目发布在 MCP 官方注册表。
 *
 * 与 /api/analyze、/api/analyze-guest 的关系:
 *   复用同一套提示词与注入防护(lib/analyze-shared.ts),不另造一份 ——
 *   分成两份迟早漂移,一条修了另一条没修。
 *
 * 限额:本端点走"轻量共用"策略 —— 不做登录,靠单次请求体上限 + 每次调用只跑一个
 *   问题来控制成本;与免注册通道(按 IP 2 次/天)分开计数,避免 MCP 调用吃掉
 *   网页试用额度。
 *
 * ⚠️ 不放进 middleware.ts 的 matcher,保持公开、不经 Clerk。
 */

export const maxDuration = 60;

const MAX_CSV_CHARS = 60_000;

const deepseek = createDeepSeek({
  apiKey: process.env.DEEPSEEK_API_KEY ?? "",
  baseURL: "https://api.deepseek.com",
});

/** 确定性列画像(不花 AI token,永远可用) */
function profileCsv(csvContent: string) {
  const lines = csvContent.split(/\r?\n/).filter((l) => l.trim().length > 0);
  if (lines.length === 0) return "The CSV appears to be empty.";
  const header = lines[0].split(",").map((h) => h.trim().replace(/^"|"$/g, ""));
  const rows = lines.slice(1);
  const cols = header.length;

  const numeric = header.map(() => 0);
  const blank = header.map(() => 0);
  for (const r of rows) {
    const cells = r.split(",");
    for (let i = 0; i < cols; i++) {
      const v = (cells[i] ?? "").trim();
      if (v === "") blank[i]++;
      else if (!Number.isNaN(Number(v.replace(/,/g, "")))) numeric[i]++;
    }
  }

  const table = header
    .map((h, i) => {
      const kind = rows.length && numeric[i] / Math.max(1, rows.length - blank[i]) > 0.8 ? "number" : "text";
      return `  ${i + 1}. "${h}" — ${kind}, ${blank[i]} blank`;
    })
    .join("\n");

  return [
    `Rows: ${rows.length} (excluding header)`,
    `Columns: ${cols}`,
    "Column profile:",
    table,
    "",
    `Header: ${header.join(" | ")}`,
  ].join("\n");
}

const handler = createMcpHandler((server) => {
  server.registerTool(
    "csv_profile",
    {
      title: "Profile a CSV",
      description:
        "Return a deterministic profile of CSV text: row count, column count, each column's " +
        "name, whether it looks numeric or text, and how many blanks it has. " +
        "Runs locally without an AI model, so it is fast and always available.",
      inputSchema: z.object({
        csvContent: z.string().describe("The raw CSV text, including the header row."),
      }),
    },
    async ({ csvContent }) => {
      if (typeof csvContent !== "string" || csvContent.trim().length === 0) {
        return { content: [{ type: "text", text: "No CSV content was provided." }], isError: true };
      }
      if (csvContent.length > MAX_CSV_CHARS) {
        return {
          content: [
            {
              type: "text",
              text: `That CSV is ${csvContent.length} characters; this tool accepts up to ${MAX_CSV_CHARS}. ` +
                "Trim it to the columns you need, or use the web app for larger files.",
            },
          ],
          isError: true,
        };
      }
      return { content: [{ type: "text", text: profileCsv(csvContent) }] };
    },
  );

  server.registerTool(
    "analyze_csv",
    {
      title: "Ask a question about a CSV",
      description:
        "Ask a question about CSV data in plain English and get a written answer back " +
        "(totals, trends, outliers, comparisons, a recommended chart). " +
        "The CSV text is analysed and discarded; nothing is stored.",
      inputSchema: z.object({
        csvContent: z.string().describe("The raw CSV text to analyse, including the header row."),
        question: z.string().describe("The question to answer, in plain English."),
      }),
    },
    async ({ csvContent, question }) => {
      if (typeof csvContent !== "string" || csvContent.trim().length === 0) {
        return { content: [{ type: "text", text: "No CSV content was provided." }], isError: true };
      }
      if (typeof question !== "string" || question.trim().length === 0) {
        return { content: [{ type: "text", text: "No question was provided." }], isError: true };
      }
      if (!process.env.DEEPSEEK_API_KEY) {
        return {
          content: [
            { type: "text", text: "The analysis service is not configured right now. Please try csv_profile instead." },
          ],
          isError: true,
        };
      }
      if (csvContent.length > MAX_CSV_CHARS) {
        return {
          content: [
            {
              type: "text",
              text: `That CSV is ${csvContent.length} characters; this tool accepts up to ${MAX_CSV_CHARS}. ` +
                "Trim it to the columns you need, or use the web app for larger files.",
            },
          ],
          isError: true,
        };
      }

      // 与网页端同一套截断规则 + 同一套提示注入防护
      const { system } = buildAnalyzePrompt(csvContent);
      try {
        const { text } = await generateText({
          model: deepseek("deepseek-chat"),
          system,
          prompt: question,
        });
        const answer = cleanAnswer(text);
        const chart = extractChartData(text);
        const suffix = chart ? `\n\nChart suggestion: ${JSON.stringify(chart)}` : "";
        return { content: [{ type: "text", text: `${answer}${suffix}` }] };
      } catch (err) {
        console.error("MCP analyze_csv error:", err);
        return {
          content: [{ type: "text", text: "The analysis failed. Please try again, or use csv_profile." }],
          isError: true,
        };
      }
    },
  );
});

export { handler as GET, handler as POST };
