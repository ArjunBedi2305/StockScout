import fs from "node:fs";
import { fetchCompanyNews } from "./search.js";
import { filterNewItems, markAsSeen } from "./dedup.js";
import { analyzeItem } from "./ai.js";
import { sendAlertDigest } from "./email.js";

const MIN_SCORE = Number(process.env.MIN_RELEVANCE_SCORE ?? 6);

async function run() {
  const watchlist = JSON.parse(fs.readFileSync("watchlist.json", "utf-8"));
  const alerts = [];

  for (const company of watchlist) {
    const rawItems = await fetchCompanyNews(company);
    const newItems = await filterNewItems(rawItems);

    for (const item of newItems) {
      const analysis = await analyzeItem(company, item);
      if (analysis.is_material && analysis.relevance_score >= MIN_SCORE) {
        alerts.push(analysis);
      }
    }

    if (newItems.length > 0) {
      await markAsSeen(newItems);
    }
  }

  await sendAlertDigest(alerts);
}

run().catch((err) => {
  console.error("[pipeline] Fatal error:", err);
  process.exit(1);
});
