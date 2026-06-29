# Portfolio (PM case-study site)

Next.js 16 + Tailwind v4. Data-driven PM portfolio — case studies of Soham's products.

## Next.js 16 caveat
This is Next 16, which has breaking changes vs. older Next. Don't assume training-data APIs/conventions — check `node_modules/next/dist/docs/` before writing framework code, and heed deprecation notices.

## Code graph (code-review-graph MCP)
This repo has a prebuilt knowledge graph. Prefer the `code-review-graph` MCP tools over Grep/Glob/Read for exploration, impact analysis, and review — they're cheaper in tokens. Use `semantic_search_nodes`/`query_graph` to find code, `get_impact_radius` for blast radius, `detect_changes`+`get_review_context` for review. Fall back to file reads only when the graph lacks what you need.
Note: this repo is not under git, so the graph does NOT auto-update — rebuild after big changes with `uvx code-review-graph build`.
