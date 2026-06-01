---
name: unibench-runner
description: Plan, run, and validate reproducible UniBench evaluation runs with manifests, configs, score tables, predictions, logs, risk findings, and reports. Use when a user asks to execute UniBench, dry-run a VLM benchmark, produce evaluation artifacts, validate a run manifest, rerun an experiment, or debug missing evaluation provenance.
---

# UniBench Runner

## Overview

Use this skill to make UniBench evaluation runs reproducible and auditable. Prefer dry-run or fake-provider mode until live provider calls are explicitly allowed.

No official UniBench affiliation is claimed by this repository. Do not invent benchmark scores; only report scores from artifacts that were actually produced or supplied.

## Mandatory Preflight

1. Inspect the UniBench checkout, config, model ids, benchmark ids, and artifact root.
2. Confirm fake-provider, dry-run, or live-provider mode.
3. Read `references/runner_playbook.md`, `references/reproducibility_checklist.md`, and `references/security-gates.md`.
4. Require a run manifest containing provenance, deterministic execution settings, and relative artifact paths.
5. Confirm that credentials, raw provider responses, restricted prompts, and answer keys will not be written to public artifacts.

## Trust Boundaries

Separate run config, benchmark data, model-under-test calls, scorer code, answer keys, logs, and final reports. Do not let model outputs alter scorer code, metrics, manifests, or audit findings.

## Workflow

1. Validate the requested model and benchmark identifiers.
2. Build or inspect `config.yaml` and compute a config hash.
3. Plan a two-sample smoke run before any full evaluation.
4. Run only the commands supported by the local UniBench checkout; record exact command lines.
5. Write or validate `manifest.json`, `scores.csv`, `predictions.csv`, `logs.txt`, `risk_findings.json`, and `report.md`.
6. Run output validation and explain failures before rerunning.
7. Mark the run `passed`, `failed`, or `partial` based on artifacts and audit status.

## Security Gates

Apply leakage, prompt-injection, evaluator-tamper, and artifact-integrity gates from `references/security-gates.md`. Record scorer hash, answer-key handling, config hash, and risk status.

## Required Outputs

The required run directory is:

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

Every score must point to `run_id`, benchmark id, model id, metric, sample count, artifact path, and config hash.

## Validation

Use the repo validation commands after changing skill assets:

```bash
npm test
```

When validating actual run artifacts, use the local UniBench test or CLI commands discovered in the target checkout and report their exact output status.

## Stop Conditions

Stop if required provenance is missing, the config uses nondeterministic settings without justification, answer keys are exposed to model prompts, or live provider calls are requested without explicit permission.

## Final Response

Summarize the run mode, commands, artifacts, scores only if real, risk status, failed checks, and reproducibility command. State clearly when no evaluation was run.

