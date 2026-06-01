#!/usr/bin/env node
"use strict";

const fs = require("fs");
const os = require("os");
const path = require("path");
const { spawnSync } = require("child_process");

const { SKILLS } = require("./install");

function fail(message) {
  throw new Error(message);
}

function parseArgs(argv) {
  let skillsDir = path.join(os.tmpdir(), "unibench-skills-suite-smoke");
  for (let index = 0; index < argv.length; index += 1) {
    if (argv[index] === "--skills-dir") {
      skillsDir = path.resolve(argv[index + 1]);
      index += 1;
    } else {
      fail(`Unknown option: ${argv[index]}`);
    }
  }
  return { skillsDir };
}

function runInstaller(skillsDir) {
  const installScript = path.join(__dirname, "install.js");
  return spawnSync(process.execPath, [installScript, "--skills-dir", skillsDir], {
    cwd: path.resolve(__dirname, ".."),
    encoding: "utf8",
  });
}

function assertInstall(skillsDir, output) {
  for (const skill of SKILLS) {
    if (!output.includes(skill)) {
      fail(`installer output missing skill name: ${skill}`);
    }
    for (const required of ["SKILL.md", path.join("agents", "openai.yaml"), path.join("references", "security-gates.md")]) {
      const installedPath = path.join(skillsDir, skill, required);
      if (!fs.existsSync(installedPath)) {
        fail(`installed skill missing ${required}: ${installedPath}`);
      }
    }
  }
  for (const expected of [
    "Installed UniBench Codex Skill Suite.",
    "Location:",
    skillsDir,
    "Use $unibench-foundry to plan a reproducible UniBench evaluation for CLIP and OpenCLIP.",
  ]) {
    if (!output.includes(expected)) {
      fail(`installer output missing: ${expected}`);
    }
  }
}

function main() {
  const { skillsDir } = parseArgs(process.argv.slice(2));
  fs.rmSync(skillsDir, { recursive: true, force: true });
  fs.mkdirSync(skillsDir, { recursive: true });
  fs.writeFileSync(path.join(skillsDir, "unrelated-skill.txt"), "keep\n");

  for (let pass = 1; pass <= 2; pass += 1) {
    const result = runInstaller(skillsDir);
    if (result.status !== 0) {
      fail(`installer pass ${pass} failed:\n${result.stdout}\n${result.stderr}`);
    }
    assertInstall(skillsDir, result.stdout);
  }

  if (!fs.existsSync(path.join(skillsDir, "unrelated-skill.txt"))) {
    fail("installer deleted unrelated user file");
  }

  console.log(`Smoke installed ${SKILLS.length} skills into ${skillsDir}.`);
}

if (require.main === module) {
  try {
    main();
  } catch (error) {
    console.error(error.message);
    process.exit(1);
  }
}

