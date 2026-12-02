# AI Search Facts (perishable: check the header before relying on anything below)

last-verified: 2026-12-02 · ttl-days: 90 · refresh: review current official Google Search AI-feature guidance, the Search Central changelog for structured-data changes, and current primary research on AI citations and referrals. Keep vendor metrics labeled with their sample and method; don't present them as universal.
changes: 2026-12-02 refreshed against Google Search Central's AI features guidance and changelog. Google says ordinary SEO fundamentals apply, there are no special AI-feature markup requirements, FAQ rich results were removed in May 2026, and HowTo rich results were retired in 2023. Removed unsourced cross-market usage, click-through and citation-persistence estimates; current third-party measurements vary by dataset and could not be independently established from primary sources in this refresh.

## Google AI features

- Google says the same foundational SEO practices apply to AI Overviews and AI Mode: allow crawling, make important content available as text, make pages easy to find through internal links, and keep structured data consistent with visible content.
- Google says there are no additional technical requirements or special schema.org markup for inclusion in AI Overviews or AI Mode. Eligibility still requires the page to be indexed and eligible for a Search snippet; indexing and serving are not guaranteed.
- Google Search's AI-optimization guide emphasizes distinctive, useful, non-commodity information. Rephrasing other pages without adding first-hand evidence is not a citation strategy.
- Search Console reports AI-feature visits in the Web search type. Google recommends the Performance report for measuring search traffic; site owners should also measure actual enquiries or sales.
- Google's June 2026 documentation update says `llms.txt` is not needed for Google Search and has no positive or negative visibility or ranking effect.

Sources: [AI features and your website](https://developers.google.com/search/docs/appearance/ai-features), [Google's generative AI optimization guide](https://developers.google.com/search/docs/fundamentals/ai-optimization-guide), [Search Central updates](https://developers.google.com/search/updates).

## Structured data and rich results

- Article schema remains a supported structured-data type. Google's structured-data guidance says markup can make a page eligible for a rich result, but does not guarantee one.
- FAQ rich results are no longer shown in Google Search; the Search Central changelog records the deprecation on May 7, 2026 and removal of the FAQ feature documentation in June 2026. FAQ content may still help readers and answer extraction, but FAQPage markup should not be sold as a rich-result tactic.
- HowTo rich results were removed from mobile in 2023 and then desktop; do not generate HowTo schema.
- Article, Person and Organization markup can clarify attribution and page identity. Use accurate visible information; Google does not require schema specifically for AI features.

Sources: [Search Central structured-data changelog](https://developers.google.com/search/updates), [supported structured-data gallery](https://developers.google.com/search/docs/appearance/structured-data/search-gallery), [HowTo and FAQ changes](https://developers.google.com/search/blog/2023/08/howto-faq-changes).

## Crawlers and discovery

- OpenAI says public websites can appear in ChatGPT Search; allowing OAI-SearchBot and allowing its published IP traffic through the host/CDN makes a page eligible for inclusion, but does not guarantee placement. GPTBot is a separate user agent for potential model training; allowing SearchBot does not require allowing GPTBot.
- Bing recommends IndexNow to notify Bing and participating search engines about new, updated or deleted URLs. Submission can speed discovery; it does not guarantee indexing or ranking.
- Keep these controls distinct: robots.txt and host/CDN rules affect crawler access; a submission signal is not a substitute for crawlability, a sitemap, or useful content.

Sources: [OpenAI publisher FAQ](https://help.openai.com/en/articles/12627856-publishers-and-developers-faq), [Bing URL submission](https://www.bing.com/webmasters/help/URL-Submission-62f2860b), [Bing IndexNow](https://www.bing.com/webmasters/help/indexnow-0z209wby).

## Using AI-search studies

- Citation and referral studies report results for particular engines, prompts, industries, date ranges and measurement methods. Keep those details with any figure, and avoid treating one study as a stable market-wide rate.
- For an individual brief, record the exact query and date, whether an AI Overview was visibly present, the cited URLs, and how each cited passage supports the answer. If the research interface does not expose an AI answer or its citations, mark it unobserved rather than inferring absence.
- No citation, ranking, referral or rich-result outcome is guaranteed. Build for the searcher's task first and measure the outcome on the published page.
