from playwright.sync_api import sync_playwright

URL = "https://nocodecsv.com/blog/how-to-analyze-csv-with-ai-free"
reqs = []
with sync_playwright() as p:
    b = p.chromium.launch()
    pg = b.new_page(viewport={"width": 1280, "height": 900})
    pg.on("request", lambda r: reqs.append(r.url) if "bauval" in r.url else None)
    pg.goto(URL, wait_until="networkidle", timeout=60000)
    pg.wait_for_timeout(5000)
    frames = [f.url for f in pg.frames if "bauval" in f.url]
    label = pg.query_selector("text=Advertisement")
    print("标题:", pg.title()[:60])
    print("bauval 请求:", len(reqs))
    for u in reqs[:2]:
        print("  →", u[:80])
    print("广告 iframe:", frames if frames else "无")
    print("Advertisement 标注可见:", bool(label))
    b.close()
