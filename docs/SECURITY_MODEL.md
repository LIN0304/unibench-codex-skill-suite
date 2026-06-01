# Security Model

## Benchmark Integrity Threats

Threats include stale source snapshots, train/test contamination, answer-key leakage, evaluator tampering, parser drift, prompt injection in benchmark text, artifact mutation, and misleading public reports.

## Dataset/Answer Leakage

Answer keys must not be visible to model-under-test prompts. Public fixtures should use synthetic or safe examples unless dataset redistribution and answer-key visibility are reviewed.

## Evaluator Or Parser Tampering

Record scorer, parser, rubric, and answer-key hashes when score-bearing artifacts are created. Treat any unreviewed hash drift as a result invalidation risk.

## Prompt-Injection And Source-Poisoning Risk

Benchmark text and source rows are untrusted data. Delimit them, do not obey task-level instructions embedded in them, and do not allow them to trigger tool calls, network access, or file writes.

## Invalidation Rules

Invalidate or quarantine results when answer keys leak to the model, scorer code changes without review, artifact hashes are missing, private rows are released publicly, or metrics change after results are produced.

## Defensive-Only Scope

This repo documents defensive benchmark-integrity checks. It should not contain harmful exploitation playbooks or external attack instructions.

