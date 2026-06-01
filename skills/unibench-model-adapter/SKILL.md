---
name: unibench-model-adapter
description: Design, implement, and review UniBench model adapters with metadata, request/response contracts, smoke predictions, redaction rules, retry behavior, and license notes. Use when a user asks to add a VLM, connect a provider endpoint, create a UniBench adapter, validate adapter output parsing, or draft a model card before evaluation.
---

# UniBench Model Adapter

## Overview

Use this skill to add or review a model adapter before benchmark runs depend on it. An adapter is accepted only when model identity, endpoint contract, parsing, redaction, and smoke prediction evidence are clear.

No official UniBench affiliation is claimed by this repository. Do not invent benchmark scores or imply performance before a real evaluation run exists.

## Mandatory Preflight

1. Identify model provider, model id, checkpoint or version, endpoint type, and license or usage constraints.
2. Confirm no credentials will be logged or committed.
3. Read `references/adapter_contract.md`, `references/model_metadata_schema.md`, and `references/security-gates.md`.
4. Require a fake-provider or recorded-fixture smoke path before live calls.
5. Define redaction for prompts, raw responses, errors, headers, cookies, and usage metadata.

## Trust Boundaries

Treat provider credentials, request payloads, raw provider responses, parsed answers, retry logs, and usage records as separate trust zones. Never let provider output change adapter code or scoring rules.

## Workflow

1. Draft the model metadata YAML.
2. Define request JSON, response JSON, parsing rules, finish reasons, errors, and usage fields.
3. Implement or review retry, timeout, rate-limit, and cost accounting behavior.
4. Add a smoke prediction fixture with deterministic input and expected parse shape.
5. Validate that logs redact secrets and restricted payloads.
6. Block benchmark claims until `$unibench-runner` produces a real run artifact.

## Security Gates

Apply the gates in `references/security-gates.md`: secret redaction, raw response handling, prompt-injection isolation, cost/network policy, public-release profile, and artifact provenance.

## Required Outputs

- adapter implementation plan
- model metadata YAML
- request/response contract
- smoke prediction checklist
- redaction and logging policy
- retry/rate-limit policy
- model card draft
- unresolved risks

## Validation

Run local adapter tests or smoke commands from the target UniBench checkout when present. For this skill-suite repo, run:

```bash
npm test
```

## Stop Conditions

Stop if model identity is a mutable alias with no version pin, license or usage constraints are unknown and unflagged, credentials could be logged, or smoke prediction evidence is missing.

## Final Response

Summarize adapter readiness, model identity, smoke evidence, redaction status, validation commands, and blocked benchmark claims.

