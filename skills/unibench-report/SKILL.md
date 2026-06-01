---
name: unibench-report
description: Turn UniBench manifests, scores, predictions, logs, and audit findings into decision-grade reports with capability matrices, caveats, reproducibility instructions, risk findings, and model-selection recommendations. Use when a user asks to summarize a run, compare VLMs, prepare a public evaluation report, explain benchmark results, or convert raw UniBench artifacts into a publishable Markdown report.
---

# UniBench Report

## Overview

Use this skill to write reports that decision makers can trust. Separate facts, assumptions, interpretation, and recommendations, and tie every claim to an artifact.

No official UniBench affiliation is claimed by this repository. Do not invent benchmark scores, model rankings, or audit outcomes.

## Mandatory Preflight

1. Inspect manifest, config, scores, predictions, logs, risk findings, and prior reports.
2. Read `references/report_playbook.md`, `references/capability_taxonomy.md`, and `references/security-gates.md`.
3. Confirm the visibility profile: `private`, `restricted`, or `public`.
4. Require audit status before public release.
5. Reject score tables that lack run id, artifact path, config hash, and sample count.

## Trust Boundaries

Treat raw provider responses, restricted prompts, answer keys, private rows, and audit notes as higher-risk than public summary text. Do not move restricted evidence into public reports without redaction.

## Workflow

1. Build a claim-to-evidence map.
2. Summarize benchmark, model, execution, metrics, failures, audit findings, artifacts, reproducibility, and limitations.
3. Create a capability matrix only from real metrics and documented benchmark tags.
4. State caveats and `not valid for` use cases.
5. Include exact reproduction commands or explain why they are unavailable.
6. Run release gates before marking the report public-ready.

## Security Gates

Apply `references/security-gates.md`: visibility profile, redaction, score provenance, leakage/tamper audit status, artifact paths, and public-release checks.

## Required Outputs

- executive summary
- benchmark and model metadata
- execution protocol
- metrics table with caveats
- capability matrix
- runtime and cost notes when available
- failures and audit findings
- artifacts and reproducibility commands
- limitations and recommendation
- `not valid for` section

## Validation

Run repository checks after editing skill content:

```bash
npm test
```

For real reports, validate that referenced artifacts exist and every metric links to a run id and config hash.

## Stop Conditions

Stop if score provenance is missing, audit findings are unresolved for public release, artifacts do not exist, report text implies official affiliation, or the report blends assumptions with facts.

## Final Response

Summarize the report status, core findings, caveats, artifact references, validation commands, and public-release blockers.

