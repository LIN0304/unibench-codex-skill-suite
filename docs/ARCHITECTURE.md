# Architecture

The repository is intentionally small:

- `skills/` contains the six Codex skills.
- `scripts/install.js` copies the skills into a Codex skills directory.
- `scripts/validate-skill-layout.js` verifies skill metadata and safety sections.
- `scripts/validate-examples.js` verifies example artifact contracts.
- `scripts/smoke-test-install.js` verifies idempotent local installation.
- `examples/` contains prompts, manifests, predictions, and report fixtures.
- `docs/` records quality, security, application, and release expectations.

The skills are not a replacement for UniBench. They are workflow instructions and fixtures for maintainers who use Codex around a UniBench checkout.

