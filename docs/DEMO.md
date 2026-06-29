# Demo

```bash
node bin/robots-ai-policy-doctor.js examples/good.txt --profile strict
```

Expected result: grade A.

```bash
node bin/robots-ai-policy-doctor.js examples/bad.txt --format markdown
```

Expected result: conflicting GPTBot policy, missing fallback group, bad Disallow path, and relative Sitemap warnings.
