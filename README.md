# UniBench Codex Skill Suite

[![License: Apache-2.0](https://img.shields.io/badge/License-Apache--2.0-blue.svg)](LICENSE)

Codex skills for reproducible, auditable UniBench VLM evaluation workflows.

UniBench benchmark work is more than running an evaluation command. A useful maintenance workflow needs model and benchmark provenance, adapter review, dataset-license checks, artifact validation, leakage review, and reports that separate evidence from interpretation. This repository packages those workflows as installable Codex skills.

This is an independent skill-suite project. It is not official UniBench support, and it does not ship UniBench source code, datasets, benchmark answer keys, or claimed benchmark results.

## Install

Install the skills into the default Codex skills directory:

```bash
npx --yes unibench-codex-skill-suite@latest
```

Install from a local checkout while developing:

```bash
node scripts/install.js
```

Install to a custom location:

```bash
node scripts/install.js --skills-dir /tmp/unibench-skills
```

Install to the legacy Codex location:

```bash
node scripts/install.js --legacy-codex-dir
```

After installing, restart Codex and try:

```text
Use $unibench-foundry to plan a reproducible UniBench evaluation for CLIP and OpenCLIP.
```

## Skills

- `$unibench-foundry`: route evaluation, adapter, benchmark, audit, and report requests to the right workflow.
- `$unibench-runner`: plan or run UniBench evaluations with reproducible artifacts and validation gates.
- `$unibench-model-adapter`: design and review new model adapters before benchmark claims are made.
- `$unibench-benchmark-builder`: specify benchmark additions with metrics, dataset contracts, baselines, and leakage controls.
- `$unibench-auditor`: audit benchmark integrity, leakage, evaluator tampering, prompt injection, and artifact provenance.
- `$unibench-report`: turn run artifacts into decision-grade reports with caveats and recommendations.

## Evidence Policy

No workflow in this repository should invent benchmark scores, adoption metrics, affiliations, or acceptance claims. Every score-producing path must trace a result to:

- model version
- benchmark version
- dataset split
- UniBench version
- git commit
- config hash
- hardware
- seed
- output artifact path
- risk status

The canonical output shape is:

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

## Development

Run the validation ladder before publishing or submitting this repository:

```bash
npm test
npm run pack:dry-run
npm run publish:dry-run
```

The installer uses only Node.js built-ins and does not require network access after the npm package is available.

## Non-Goals

- Do not replace UniBench itself.
- Do not claim official affiliation or endorsement.
- Do not include datasets, answer keys, or third-party assets without license review.
- Do not publish unverifiable leaderboard claims.
- Do not add a scheduler or automation owner inside this repository unless that becomes an explicit project requirement.

## License

Apache License 2.0. See [LICENSE](LICENSE).
