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
models/                        Full catalog (21 models) with filters
models/<slug>/                 13 model landing pages
pricing/                       Pay-as-you-go, Day Pass, memberships
day-pass/                      $5 / 24h unlimited DeepSeek
tools/cost-calculator/         Interactive token-cost calculator
alternatives/openrouter/       Fair comparison and migration guide
guides/                        5 integration guides (OpenAI SDK, Cursor, Cline, Open WebUI, LangChain)
blog/                          4 pricing/model-selection articles
faq/, about/                   Trust and support pages
sitemap.xml, robots.txt        Crawler directives
llms.txt                       Summary for AI crawlers
```

## Price accuracy

Prices are mirrored from the live catalog (`https://app.apivolta.com/api/commercial/catalog`) as of **2026-11-27**. The live catalog and checkout are authoritative. To refresh, edit `gh-pages-build/` in the parent workspace, rebuild, and commit the generated output.

## Notes

- No secrets, API keys or customer data are stored in this repository.
- The site is plain HTML/CSS/JS; there is no build step on GitHub Pages.
- Canonical URLs are self-referential under `/apivolta/`. If a custom domain is added later, regenerate the canonical/sitemap base.
- API Volta is an independent gateway and is not affiliated with the model vendors.
