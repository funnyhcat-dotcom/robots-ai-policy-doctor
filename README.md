# robots-ai-policy-doctor

[![CI](https://github.com/funnyhcat-dotcom/robots-ai-policy-doctor/actions/workflows/ci.yml/badge.svg)](https://github.com/funnyhcat-dotcom/robots-ai-policy-doctor/actions/workflows/ci.yml)
[![runtime](https://img.shields.io/badge/runtime-node%2018%2B-brightgreen)](https://nodejs.org/)
[![license](https://img.shields.io/badge/license-MIT-blue)](LICENSE)

`robots-ai-policy-doctor` is a zero-dependency CLI that audits `robots.txt` files for classic crawler hygiene and explicit AI crawler policy.

It checks for:

- missing `User-agent` groups
- missing `User-agent: *` fallback
- missing or non-absolute `Sitemap`
- invalid-looking `Allow` / `Disallow` paths
- conflicting `Allow: /` and `Disallow: /` in the same bot group
- explicit AI crawler policy for common agents such as `GPTBot`, `OAI-SearchBot`, `ChatGPT-User`, `ClaudeBot`, `Claude-SearchBot`, `Claude-User`, `PerplexityBot`, and `Google-Extended`
- notes when policy depends on crawler compliance instead of technical enforcement

## Quick start

```bash
npx robots-ai-policy-doctor ./robots.txt --profile strict --fail-on-warning
```

## Example

```txt
User-agent: *
Allow: /
Disallow: /admin/

User-agent: GPTBot
Disallow: /

User-agent: OAI-SearchBot
Allow: /

User-agent: ClaudeBot
Disallow: /

User-agent: PerplexityBot
Allow: /

Sitemap: https://example.com/sitemap.xml
```

## CLI

```text
robots-ai-policy-doctor <robots.txt> [options]

Options:
  --profile <basic|strict>       Audit profile (default: basic)
  --format <text|json|markdown>  Output format (default: text)
  --fail-on-error                Exit non-zero when errors are found
  --fail-on-warning              Exit non-zero on warnings or errors
```

## Notes on AI crawlers

This tool audits the text policy you publish. `robots.txt` is a convention; it does not technically force every crawler to comply. For high-risk content, pair robots policy with authentication, network controls, WAF rules, and page-level metadata where appropriate.

References used for the default bot names include OpenAI crawler documentation, Anthropic crawler opt-out guidance, and Perplexity crawler documentation.

## Exit codes

- `0`: audit completed and passed selected failure mode
- `1`: audit completed but failed `--fail-on-error` or `--fail-on-warning`
- `2`: invalid CLI usage or unreadable file
