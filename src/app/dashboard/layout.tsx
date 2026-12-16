import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "AI Excel & CSV Analysis Online — Free to Start | NoCodeCSV",
  description: "Analyze Excel and CSV data in your browser: upload a file, ask in plain English, get charts and insights instantly. Free, no tokens or credits to buy.",
  alternates: { canonical: "https://nocodecsv.com/dashboard" },
  openGraph: {
    title: "AI Excel & CSV Analysis Online — Free to Start",
    description: "Upload a file, ask in plain English, get charts and insights instantly. Free to start, no tokens to buy.",
    type: "website",
    url: "https://nocodecsv.com/dashboard",
    siteName: "NoCodeCSV",
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title: "AI Excel & CSV Analysis Online — Free to Start",
    description: "Upload an Excel or CSV file and ask in plain English. Charts and insights instantly.",
  },
};

export default function DashboardLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
