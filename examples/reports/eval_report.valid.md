# UniBench Evaluation Report

## Summary

Example fixture report for validating the report contract. This document does not claim a real benchmark result.

## Benchmark

`vg_relation` smoke fixture.

## Model

`clip_resnet50` example fixture.

## Execution

Fake-provider mode, seed 42, CPU.

## Metrics

Accuracy: 0.5 over two synthetic smoke samples.

## Failures

No fixture failures.

## Audit Findings

No leakage, evaluator-tamper, or prompt-injection issue is represented in this synthetic fixture.

## Artifacts

- `manifest.json`
- `scores.csv`
- `predictions.csv`
- `risk_findings.json`

## Reproduce

```bash
unibench evaluate --config config.yaml
```

## Limitations

This is a contract fixture, not a real benchmark run.

