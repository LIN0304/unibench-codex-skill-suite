# Contributing

Thank you for helping make benchmark maintenance more reproducible.

## Pull Request Requirements

- Explain the workflow or skill behavior being changed.
- Include evidence for any benchmark, adapter, or report claim.
- Run `npm test` before opening a PR.
- Run `npm run pack:dry-run` when package contents or installer behavior change.
- Keep new skill instructions concise and move detailed playbooks into `references/`.

## Evidence Requirements

Benchmark-related PRs should identify:

- source URL or local artifact path
- source snapshot date
- parser or adapter status
- config hash
- run id when scores are involved
- visual or secondary check status when available
- known caveats and invalidation risks

## Adding a Skill

Add skills under `skills/<name>/` with:

- `SKILL.md`
- `agents/openai.yaml`
- `references/`

Then update `scripts/validate-skill-layout.js`, `scripts/install.js`, `README.md`, and examples.

## No Fabrication Policy

Do not add fake scores, fake usage numbers, fake affiliations, or speculative claims presented as facts. Mark future work as roadmap.

