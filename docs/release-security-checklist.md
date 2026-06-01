# Release Security Checklist

- Run secret scan or manual search for keys, bearer tokens, cookies, and private paths.
- Verify fake-provider defaults in examples.
- Verify no network defaults are enabled.
- Verify no answer keys, private rows, or restricted prompts are in public artifacts.
- Run `npm test`.
- Run `npm run pack:dry-run`.
- Verify public GitHub repo visibility and Apache-2.0 license detection.

