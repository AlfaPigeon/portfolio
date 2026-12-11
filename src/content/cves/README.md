# CVE write-ups

One file per CVE, named after the CVE id in lowercase, e.g. `cve-2026-12345.mdx`.

1. Add the CVE facts (score, product, timeline, advisory link) to `DATA.security.cves` in `src/data/resume.tsx`.
2. Add the write-up here with a `summary` in the frontmatter:

```mdx
---
summary: "One sentence that describes the vulnerability (used as the page description)."
updatedAt: "May 05, 2026" # optional
---

## TL;DR
...
```

The page is served at `/security/<cve-id-in-lowercase>`. Without a write-up file, the page shows "write-up in progress".
