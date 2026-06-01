# Security Gates

- Redact API keys, bearer tokens, cookies, emails, and raw credentials.
- Do not write raw provider responses into public artifacts unless explicitly scrubbed.
- Record provider, model id, and model version.
- Document network and cost policy.
- Keep adapter output from modifying scorer code or benchmark labels.
- Block completion if smoke prediction evidence is absent.

