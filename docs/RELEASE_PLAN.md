# Release Plan

## v0.1.0

- Publish public GitHub repo under Apache-2.0.
- Validate skill metadata and installer behavior.
- Verify npm pack contents.
- Tag only after public repo and license detection are verified.

## Pre-Release Commands

```bash
npm test
npm run pack:dry-run
npm run publish:dry-run
```

## Release Evidence

Record:

- git commit
- tag
- validation commands
- npm dry-run status
- GitHub repo visibility
- GitHub license detection

