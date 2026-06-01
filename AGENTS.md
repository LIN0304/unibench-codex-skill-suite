# Repository Instructions

## Mission

Maintain an installable public Codex skill suite for reproducible, auditable UniBench VLM evaluation workflows.

## Non-Negotiables

- Use Apache-2.0 metadata everywhere.
- Do not claim official UniBench affiliation unless verified in source.
- Do not invent benchmark scores, stars, downloads, users, grants, acceptance, or production usage.
- Do not copy UniBench source, datasets, answer keys, or third-party assets unless their licenses are reviewed and documented.
- Preserve evidence boundaries: facts, assumptions, interpretations, and recommendations must stay separate.

## Read Before Editing

- `README.md` for user-facing scope.
- `docs/QUALITY_BAR.md` for acceptance rules.
- `docs/SECURITY_MODEL.md` for defensive integrity boundaries.
- The target skill's `SKILL.md` and linked references before changing a workflow.

## Validation Commands

```bash
npm test
npm run pack:dry-run
```

Run `npm run publish:dry-run` before any npm release.

## Final Response Contract

When changing this repo, summarize:

- files changed
- validation commands run
- any failed checks and root cause
- whether GitHub/npm publication state changed

