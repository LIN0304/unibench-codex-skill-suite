#!/usr/bin/env node
"use strict";

const { spawnSync } = require("child_process");
const path = require("path");

const script = path.resolve(__dirname, "..", "scripts", "validate-skill-layout.js");
const result = spawnSync(process.execPath, [script], { encoding: "utf8" });
process.stdout.write(result.stdout);
process.stderr.write(result.stderr);
process.exit(result.status);

