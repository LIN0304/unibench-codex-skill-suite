# Quality Bar

## Score Provenance Requirements

Every score must map to:

- run id
- model id and version
- benchmark id and version
- dataset split
- UniBench version or commit
- config hash
- hardware profile
- seed
- artifact path
- risk status

## Snapshot And Parser Requirements

- Record source snapshot date and URI.
- Record parser or adapter version.
- Record scorer hash when score-bearing artifacts are created.
- Reject mutable model aliases unless the alias is explicitly caveated.

## Visual Verification Requirements

When a dashboard or visual report is generated, capture or describe the verification method. Do not treat a generated file as correct without checking the rendered or parsed output.

## Adapter Acceptance Checklist

- Model identity is pinned.
- Request and response schemas are documented.
- Retry, timeout, cost, and rate-limit policies are documented.
- Secret redaction is covered.
- Smoke prediction evidence exists.
- Benchmark claims are blocked until a real run exists.

## Dashboard/Report Acceptance Checklist

- All metrics are numeric and bounded.
- Sample counts add up.
- Audit status is visible.
- Referenced artifacts exist.
- Limitations and `not valid for` are present.
- Public reports contain no restricted data, secrets, or raw provider responses.

