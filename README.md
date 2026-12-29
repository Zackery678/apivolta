# API Volta — Marketing & SEO Site

Static marketing site for **API Volta**, an OpenAI-compatible API gateway for DeepSeek, GLM, Kimi, Qwen, MiniMax and Hunyuan models.

- **Live site:** https://zackery678.github.io/apivolta/
- **Product / sign-up:** https://app.apivolta.com/
- **Base URL for API calls:** `https://app.apivolta.com/v1`

## Purpose

This site is a top-of-funnel resource: model landing pages, a price catalog, integration guides, cost articles, a token-cost calculator and an OpenRouter comparison. Every call to action links to `app.apivolta.com` with `utm_source=github_pages` so traffic and conversions can be attributed.

## Structure

```
index.html                     Home
models/                        Selected catalog examples with filters
models/<slug>/                 Model guides, including a legacy DeepSeek link
pricing/                       Pay-as-you-go, Day Pass, memberships
day-pass/                      $8.80 / 72h DeepSeek V4.1 Flash
tools/cost-calculator/         Interactive token-cost calculator
alternatives/openrouter/       Fair comparison and migration guide
guides/                        5 integration guides (OpenAI SDK, Cursor, Cline, Open WebUI, LangChain)
blog/                          4 pricing/model-selection articles
faq/, about/                   Trust and support pages
sitemap.xml, robots.txt        Crawler directives
llms.txt                       Summary for AI crawlers
```

## Price accuracy

Selected standard model prices were checked against the live catalog (`https://app.apivolta.com/api/commercial/catalog`) as of **2026-12-29**. The live catalog and checkout are authoritative. To refresh, edit `gh-pages-build/` in the parent workspace, rebuild with `build.py --output <isolated-directory>`; never generate into the shared checkout.

## Notes

- No secrets, API keys or customer data are stored in this repository.
- The site is plain HTML/CSS/JS; there is no build step on GitHub Pages.
- Canonical URLs are normally self-referential under `/apivolta/`; the retired DeepSeek model page points to its successor. If a custom domain is added later, regenerate the canonical/sitemap base.
- API Volta is an independent gateway and is not affiliated with the model vendors.
