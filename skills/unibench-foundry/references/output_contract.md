# Output Contract

Evaluation runs should write:

```text
outputs/runs/<run_id>/
  manifest.json
  config.yaml
  scores.csv
  predictions.csv
  logs.txt
  risk_findings.json
  report.md
```

Use relative artifact paths. Do not write secrets, raw provider credentials, answer keys, hidden reasoning, or restricted rows into public artifacts.

