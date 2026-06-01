# Security Threat Model

Assets: answer keys, benchmark rows, source snapshots, scorer code, parser code, model outputs, provider credentials, run manifests, score tables, and public reports.

Trust boundaries:

- source data versus model-visible prompt
- answer key versus scorer
- provider response versus parser
- private artifacts versus public report
- skill instructions versus untrusted benchmark text

Primary adversaries are accidental leakage, stale data, poisoned source rows, compromised adapters, and overconfident reporting.

