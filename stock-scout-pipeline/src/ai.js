// Stage 3: Analyze new items with an LLM and return structured trading signals.

export async function analyzeItem(company, item) {
  // TODO: Call Gemini API with structured JSON output schema
  console.log(`[ai] Analyzing item for ${company.ticker}: ${item.title ?? "untitled"}`);
  return {
    ticker: company.ticker,
    is_material: false,
    relevance_score: 0,
    sentiment: "neutral",
    category: "other",
    headline: item.title ?? "",
    summary: "",
    trading_implication: "",
    source_url: item.url ?? ""
  };
}
