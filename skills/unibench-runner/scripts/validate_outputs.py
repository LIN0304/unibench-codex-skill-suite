#!/usr/bin/env python3
"""Validate that a UniBench run artifact directory has the required files."""

import argparse
import pathlib
import sys


REQUIRED = [
    "manifest.json",
    "config.yaml",
    "scores.csv",
    "predictions.csv",
    "logs.txt",
    "risk_findings.json",
    "report.md",
]


def main() -> int:
    parser = argparse.ArgumentParser()
    parser.add_argument("run_dir")
    args = parser.parse_args()

    root = pathlib.Path(args.run_dir)
    missing = [name for name in REQUIRED if not (root / name).exists()]
    if missing:
        print("Missing required artifacts:")
        for name in missing:
            print(f"- {name}")
        return 1
    print(f"Validated required artifacts in {root}")
    return 0


if __name__ == "__main__":
    sys.exit(main())

