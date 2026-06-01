#!/usr/bin/env python3
"""Collect a minimal UniBench run manifest skeleton."""

import argparse
import datetime as dt
import json


def main() -> None:
    parser = argparse.ArgumentParser()
    parser.add_argument("--run-id", required=True)
    parser.add_argument("--status", default="planned")
    args = parser.parse_args()

    manifest = {
        "schema_version": "1.0.0",
        "run_id": args.run_id,
        "created_at": dt.datetime.now(dt.timezone.utc).replace(microsecond=0).isoformat().replace("+00:00", "Z"),
        "status": args.status,
        "risk_status": "not_audited",
        "artifact_paths": {},
    }
    print(json.dumps(manifest, indent=2, sort_keys=True))


if __name__ == "__main__":
    main()

