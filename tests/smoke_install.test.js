#!/usr/bin/env node
"use strict";

const { spawnSync } = require("child_process");
const path = require("path");

const script = path.resolve(__dirname, "..", "scripts", "smoke-test-install.js");
const target = "/tmp/unibench-skills-suite-test-wrapper";
const result = spawnSync(process.execPath, [script, "--skills-dir", target], { encoding: "utf8" });
process.stdout.write(result.stdout);
process.stderr.write(result.stderr);
process.exit(result.status);

