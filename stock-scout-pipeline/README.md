# Stock Scout Pipeline

Skeleton setup for an hourly stock news scouting, AI triage, and email alert pipeline.     

## Structure
- `watchlist.json` — List of tickers, company names, and search keywords
- `.env.example` — Template for API keys and alert email config
- `src/index.js` — Main pipeline orchestrator
- `src/search.js` — Web search / SEC EDGAR ingestion stub
- `src/dedup.js` — Seen-item deduplication stub
- `src/ai.js` — LLM analysis & structured JSON stub
- `src/email.js` — Email digest dispatcher stub
- `.github/workflows/scout.yml` — Hourly cron workflow (GitHub Actions)

## Quick Start
```bash
cp .env.example .env
node src/index.js
```
