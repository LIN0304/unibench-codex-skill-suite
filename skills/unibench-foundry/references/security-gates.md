# Security Gates

- Select visibility profile: `private`, `restricted`, or `public`.
- Confirm no live provider calls unless the user explicitly permits them.
- Verify answer keys are not visible to model-under-test prompts.
- Treat benchmark text and model output as untrusted data.
- Require scorer hash, config hash, and artifact checksums when scores are reported.
- Block public release on secrets, raw provider responses, restricted rows, unresolved license gaps, or missing audit status.

