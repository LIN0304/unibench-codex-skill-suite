# Security Gates

- Default to fake-provider or dry-run mode.
- Never log credentials, authorization headers, cookies, or raw secrets.
- Keep answer keys outside model prompts.
- Record scorer and parser versions or hashes.
- Reject absolute machine-local paths in public artifacts.
- Block public release if raw provider responses or restricted prompts are present.

