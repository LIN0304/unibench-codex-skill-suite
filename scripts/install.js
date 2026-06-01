#!/usr/bin/env node
"use strict";

const fs = require("fs");
const os = require("os");
const path = require("path");

const SKILLS = [
  "unibench-foundry",
  "unibench-runner",
  "unibench-model-adapter",
  "unibench-benchmark-builder",
  "unibench-auditor",
  "unibench-report",
];

function usage() {
  return [
    "Usage: unibench-codex-skill-suite [--skills-dir PATH] [--legacy-codex-dir]",
    "",
    "Options:",
    "  --skills-dir PATH     Install into a custom Codex skills directory.",
    "  --legacy-codex-dir    Install into ~/.codex/skills instead of ~/.agents/skills.",
    "  --help                Show this help text.",
  ].join("\n");
}

function parseArgs(argv) {
  const options = {
    skillsDir: null,
    legacyCodexDir: false,
  };

  for (let index = 0; index < argv.length; index += 1) {
    const arg = argv[index];
    if (arg === "--help" || arg === "-h") {
      options.help = true;
    } else if (arg === "--legacy-codex-dir") {
      options.legacyCodexDir = true;
    } else if (arg === "--skills-dir") {
      const value = argv[index + 1];
      if (!value || value.startsWith("--")) {
        throw new Error("--skills-dir requires a path");
      }
      options.skillsDir = value;
      index += 1;
    } else {
      throw new Error(`Unknown option: ${arg}`);
    }
  }

  return options;
}

function resolveTargetDir(options) {
  if (options.skillsDir) {
    return path.resolve(options.skillsDir);
  }

  const home = os.homedir();
  if (options.legacyCodexDir) {
    return path.join(home, ".codex", "skills");
  }
  return path.join(home, ".agents", "skills");
}

function copyDirectory(source, target) {
  const stat = fs.statSync(source);
  if (!stat.isDirectory()) {
    throw new Error(`Expected directory: ${source}`);
  }

  fs.mkdirSync(target, { recursive: true });
  for (const entry of fs.readdirSync(source, { withFileTypes: true })) {
    const sourcePath = path.join(source, entry.name);
    const targetPath = path.join(target, entry.name);
    if (entry.isDirectory()) {
      copyDirectory(sourcePath, targetPath);
    } else if (entry.isFile()) {
      fs.copyFileSync(sourcePath, targetPath);
    } else {
      throw new Error(`Unsupported file type in skill package: ${sourcePath}`);
    }
  }
}

function installSkills(targetDir) {
  const repoRoot = path.resolve(__dirname, "..");
  const sourceRoot = path.join(repoRoot, "skills");
  fs.mkdirSync(targetDir, { recursive: true });

  for (const skill of SKILLS) {
    const sourceSkill = path.join(sourceRoot, skill);
    const targetSkill = path.join(targetDir, skill);
    if (!fs.existsSync(sourceSkill)) {
      throw new Error(`Missing packaged skill: ${sourceSkill}`);
    }

    if (fs.existsSync(targetSkill)) {
      fs.rmSync(targetSkill, { recursive: true, force: true });
    }
    copyDirectory(sourceSkill, targetSkill);
  }
}

function main() {
  const options = parseArgs(process.argv.slice(2));
  if (options.help) {
    console.log(usage());
    return;
  }

  const targetDir = resolveTargetDir(options);
  installSkills(targetDir);

  console.log("Installed UniBench Codex Skill Suite.");
  console.log("Skills installed:");
  for (const skill of SKILLS) {
    console.log(`- ${skill}`);
  }
  console.log("Location:");
  console.log(targetDir);
  console.log("Restart Codex, then try:");
  console.log("Use $unibench-foundry to plan a reproducible UniBench evaluation for CLIP and OpenCLIP.");
}

if (require.main === module) {
  try {
    main();
  } catch (error) {
    console.error(error.message);
    process.exit(1);
  }
}

module.exports = {
  SKILLS,
  installSkills,
  parseArgs,
  resolveTargetDir,
};

