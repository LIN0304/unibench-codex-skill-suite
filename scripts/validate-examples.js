#!/usr/bin/env node
"use strict";

const fs = require("fs");
const path = require("path");

const repoRoot = path.resolve(__dirname, "..");

function fail(message) {
  throw new Error(message);
}

function readJson(relativePath) {
  const absolutePath = path.join(repoRoot, relativePath);
  try {
    return JSON.parse(fs.readFileSync(absolutePath, "utf8"));
  } catch (error) {
    fail(`${relativePath} is not valid JSON: ${error.message}`);
  }
}

function requireKeys(object, keys, label) {
  for (const key of keys) {
    if (!(key in object)) {
      fail(`${label} missing key: ${key}`);
    }
  }
}

function isSha256(value) {
  return typeof value === "string" && /^[a-f0-9]{64}$/.test(value);
}

function rejectAbsolutePaths(value, label) {
  if (typeof value === "string") {
    if (value.startsWith("/") || /^[A-Za-z]:\\/.test(value)) {
      fail(`${label} contains an absolute machine-local path: ${value}`);
    }
    return;
  }
  if (Array.isArray(value)) {
    value.forEach((item, index) => rejectAbsolutePaths(item, `${label}[${index}]`));
    return;
  }
  if (value && typeof value === "object") {
    for (const [key, item] of Object.entries(value)) {
      rejectAbsolutePaths(item, `${label}.${key}`);
    }
  }
}

function validateEvalManifest() {
  const manifest = readJson("examples/manifests/eval_manifest.valid.json");
  requireKeys(manifest, ["schema_version", "run_id", "created_at", "benchmark", "model", "execution", "artifacts", "integrity", "provenance"], "eval manifest");
  if (!manifest.schema_version.match(/^1\.\d+\.\d+$/)) {
    fail("eval manifest schema_version must be semantic version 1.x.y");
  }
  if (!manifest.run_id.match(/^[a-z0-9][a-z0-9._-]+$/)) {
    fail("eval manifest run_id must be stable and lowercase");
  }
  if (!Number.isInteger(manifest.execution.seed)) {
    fail("eval manifest execution.seed must be an integer");
  }
  if (manifest.execution.decoding.temperature !== 0) {
    fail("eval manifest example must be deterministic with temperature 0");
  }
  for (const [key, value] of Object.entries(manifest.integrity.hashes)) {
    if (!isSha256(value)) {
      fail(`eval manifest hash ${key} is not lowercase SHA-256`);
    }
  }
  rejectAbsolutePaths(manifest, "eval manifest");
}

function validateJsonl(relativePath) {
  const text = fs.readFileSync(path.join(repoRoot, relativePath), "utf8").trim();
  if (!text) {
    fail(`${relativePath} is empty`);
  }
  const rows = text.split("\n").map((line, index) => {
    try {
      return JSON.parse(line);
    } catch (error) {
      fail(`${relativePath}:${index + 1} is not valid JSON: ${error.message}`);
    }
  });
  rows.forEach((row, index) => {
    requireKeys(row, ["task_id", "input_sha256", "prompt_id", "model_id", "raw_output", "parsed_answer", "finish_reason", "usage", "latency_ms", "error", "created_at"], `${relativePath}:${index + 1}`);
    if (!isSha256(row.input_sha256)) {
      fail(`${relativePath}:${index + 1} input_sha256 must be lowercase SHA-256`);
    }
    if ("chain_of_thought" in row || "hidden_reasoning" in row) {
      fail(`${relativePath}:${index + 1} must not contain hidden reasoning fields`);
    }
  });
}

function validateReport() {
  const report = readJson("examples/reports/eval_report.valid.json");
  requireKeys(report, ["schema_version", "run_id", "status", "summary", "metrics", "sample_counts", "failure_counts", "audit", "artifacts", "reproducibility", "limitations"], "eval report");
  for (const metric of report.metrics) {
    if (typeof metric.value !== "number" || metric.value < 0 || metric.value > 1) {
      fail(`metric ${metric.name} must be numeric and bounded between 0 and 1`);
    }
  }
  const counts = report.sample_counts;
  if (counts.total !== counts.scored + counts.failed + counts.skipped) {
    fail("sample counts must add up");
  }
  if (!report.audit.leakage || !report.audit.evaluator_tamper || !report.audit.prompt_injection) {
    fail("report audit must include leakage, evaluator_tamper, and prompt_injection");
  }
  rejectAbsolutePaths(report, "eval report");

  const markdown = fs.readFileSync(path.join(repoRoot, "examples/reports/eval_report.valid.md"), "utf8");
  for (const heading of ["Summary", "Benchmark", "Model", "Execution", "Metrics", "Failures", "Audit Findings", "Artifacts", "Reproduce", "Limitations"]) {
    if (!markdown.includes(`## ${heading}`)) {
      fail(`Markdown report missing heading: ${heading}`);
    }
  }
}

function main() {
  const promptDir = path.join(repoRoot, "examples", "prompts");
  const promptFiles = fs.readdirSync(promptDir).filter((name) => name.endsWith(".md"));
  if (promptFiles.length < 6) {
    fail("expected at least six example prompts");
  }
  for (const file of promptFiles) {
    const text = fs.readFileSync(path.join(promptDir, file), "utf8");
    if (!text.includes("$unibench-")) {
      fail(`${file} must invoke a UniBench skill`);
    }
  }

  validateEvalManifest();
  for (const fixture of [
    "examples/manifests/benchmark_manifest.valid.json",
    "examples/manifests/model_adapter_manifest.valid.json",
    "examples/reports/eval_report.invalid_missing_audit.json",
  ]) {
    readJson(fixture);
  }
  validateJsonl("examples/reports/predictions.valid.jsonl");
  validateReport();

  console.log("Validated UniBench examples and output contracts.");
}

if (require.main === module) {
  try {
    main();
  } catch (error) {
    console.error(error.message);
    process.exit(1);
  }
}

