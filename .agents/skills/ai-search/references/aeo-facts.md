# AEO Facts (perishable: check the header before relying on anything below)

last-verified: 2026-12-02 · ttl-days: 90 · refresh: verify Google Search Central AI-features guidance and rich-result changelog, OpenAI publisher crawler guidance, and recent peer-reviewed or clearly labeled preprint citation studies; update claims with dates and limitations. Per-brand observations belong in `./brand/algo-cache.md`, not this file.
changes: 2026-12-02 refreshed. Removed stale traffic and citation percentages whose scope or source could not be revalidated; clarified OpenAI crawler separation; added current 2026 evidence limits.

Load this file at the start of every /ai-search mode. If today is past last-verified + ttl-days, refresh FIRST and tell the user in one line: `Refreshed AEO facts (cache was N days old).`

---

## The traffic reality

- Google says its AI Overviews and AI Mode use the same SEO fundamentals as Search, with no extra eligibility requirements, special markup, or AI text files required. This is platform guidance, not a promise of inclusion. Source: https://developers.google.com/search/docs/appearance/ai-features
- Avoid treating market-wide traffic, click-through, or conversion estimates as stable facts. They vary by date, query set, country, device, and measurement method. Use a dated source and its stated scope whenever such a number is needed.

## Citation drivers (measured, strongest first)

1. **Retrieval and query fit:** recent observational work across answer engines finds that what is retrieved and the alignment between the query and source content matter. It does not establish a universal page-format recipe. Example: https://arxiv.org/abs/2610.15033 (preprint, Oct 2026).
2. **Clear, useful source material:** answer the actual question accurately, name the business or entity clearly, and substantiate distinctive claims. Treat formatting advice as a hypothesis unless tested for the target engine and query.
3. **Freshness and authority:** can matter in particular systems and topics, but no universal refresh interval or citation lift is established here. Keep dates and evidence accurate.
4. **Structured data:** Google says no special markup is required for AI features. Use supported structured data for its documented purposes and entity attribution; do not promise it will increase AI citations. Source: https://developers.google.com/search/docs/appearance/ai-features

## What the controlled studies say

- A 2026 controlled two-document RAG study tested which of two already-retrieved documents received the first citation. It found effects within that constrained setup; it does not show that the same factors govern live consumer answers or local recommendations. Source: https://doi.org/10.1145/3805712.3808445
- A 2026 large-scale study of two commercial markets reports that retrieval choices explain substantial citation variation. It is a preprint and its results should not be generalized to every engine, location, or business category. Source: https://arxiv.org/abs/2610.15033
- Study designs differ; distinguish controlled experiments, observational correlations, and product documentation. One audit is a snapshot, not a stable share-of-model estimate.

## Concentration and churn (why monitoring is the product)

- Citation sets vary by engine and run. A 2026 report comparing repeated prompts found incomplete overlap between same-day runs; the result is specific to its sampled prompts and systems. Source: https://www.axios.com/2026/10/28/ai-citation-source-geo
- Do not import source-share percentages from one engine or study into another market. Repeat captures before calling an observed change stable.

## Schema status (what died, what's left)

- **HowTo rich results: REMOVED by Google September 2023.** Never generate HowTo JSON-LD; any tool or guide recommending it is 3 years stale (a useful snake-oil tell).
- **FAQ rich results:** Google's Search documentation says the feature is no longer shown in Search. Check current documentation before promising rich-result visibility. Source: https://developers.google.com/search/updates
- **Article schema**: still baseline. The `keywords` property is dead weight, so drop it.
- **Organization / Person schema with `sameAs`**: still how engines resolve WHO is behind a page, feeding entity clarity and E-E-A-T. Google's guidance is explicit that no markup is required for AI features, so frame it as attribution hygiene, not an AI lever.
- **Spam policies apply to AI answers** (Google, May 2026): a page that would be spam in the ten blue links is spam in AI Overviews/AI Mode too.

## Index plumbing

- **OpenAI crawling:** OAI-SearchBot controls inclusion in ChatGPT Search. GPTBot is a separate crawler associated with potential model training; allowing GPTBot is not the stated Search inclusion requirement. Confirm current publisher guidance and CDN/firewall access. Source: https://help.openai.com/en/articles/12627856-publishers-and-developers-faq
- **IndexNow** is a separate discovery protocol for participating search engines; do not claim it submits pages to Google or guarantees AI citations. Check current Bing documentation before implementation.
- **llms.txt:** Google says no AI-specific text file is needed for its AI features. Its effect on other engines is unconfirmed; never promise citation gains.
- **Search Console's Generative AI performance report** shows impressions from AI Overviews/AI Mode, the first-party baseline before any third-party tracking.
