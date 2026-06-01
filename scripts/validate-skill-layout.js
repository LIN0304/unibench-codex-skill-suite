#!/usr/bin/env node
"use strict";

const fs = require("fs");
const path = require("path");

const { SKILLS } = require("./install");

const repoRoot = path.resolve(__dirname, "..");
const requiredSections = [
  "Overview",
  "Mandatory Preflight",
  "Trust Boundaries",
  "Workflow",
  "Security Gates",
  "Required Outputs",
  "Validation",
  "Stop Conditions",
  "Final Response",
];

function fail(message) {
  throw new Error(message);
}

function readText(filePath) {
  return fs.readFileSync(filePath, "utf8");
}

function parseFrontmatter(text, filePath) {
  const match = text.match(/^---\n([\s\S]*?)\n---\n/);
  if (!match) {
    fail(`${filePath} missing YAML frontmatter`);
  }

  const keys = [];
  const values = {};
  for (const line of match[1].split("\n")) {
    const keyMatch = line.match(/^([a-zA-Z_][a-zA-Z0-9_-]*):\s*(.*)$/);
    if (!keyMatch) {
      fail(`${filePath} has invalid frontmatter line: ${line}`);
    }
    keys.push(keyMatch[1]);
    values[keyMatch[1]] = keyMatch[2].replace(/^["']|["']$/g, "");
  }

  const sorted = [...keys].sort();
  if (sorted.join(",") !== "description,name") {
    fail(`${filePath} frontmatter must contain only name and description`);
  }
  return values;
}

function validateSkill(skill) {
  const skillDir = path.join(repoRoot, "skills", skill);
  const skillFile = path.join(skillDir, "SKILL.md");
  const agentFile = path.join(skillDir, "agents", "openai.yaml");
  const referencesDir = path.join(skillDir, "references");

  for (const required of [skillDir, skillFile, agentFile, referencesDir]) {
    if (!fs.existsSync(required)) {
      fail(`Missing required skill path: ${required}`);
    }
  }

  const text = readText(skillFile);
  if (text.includes("[TODO") || text.includes("Structuring This Skill") || text.includes("Replace with")) {
    fail(`${skillFile} still contains template text`);
  }

  const frontmatter = parseFrontmatter(text, skillFile);
  if (frontmatter.name !== skill) {
    fail(`${skillFile} frontmatter name ${frontmatter.name} does not match folder ${skill}`);
  }
  if (frontmatter.description.length < 80 || !frontmatter.description.includes("Use when")) {
    fail(`${skillFile} description must be trigger-ready and include "Use when"`);
  }

  for (const section of requiredSections) {
    if (!text.includes(`## ${section}`)) {
      fail(`${skillFile} missing section: ${section}`);
    }
  }

  for (const phrase of [
    "Do not invent benchmark scores",
    "No official UniBench affiliation",
    "provenance",
    "artifact",
  ]) {
    if (!text.includes(phrase)) {
      fail(`${skillFile} missing required safety phrase: ${phrase}`);
    }
  }

  const agentText = readText(agentFile);
  if (!agentText.includes(`$${skill}`)) {
    fail(`${agentFile} default prompt must reference $${skill}`);
  }

  const refs = fs.readdirSync(referencesDir).filter((name) => name.endsWith(".md"));
  if (!refs.includes("security-gates.md")) {
    fail(`${referencesDir} missing security-gates.md`);
  }
  if (refs.length === 0) {
    fail(`${referencesDir} must contain at least one reference file`);
  }
}

function main() {
  const skillRoot = path.join(repoRoot, "skills");
  const actual = fs.readdirSync(skillRoot).filter((name) => fs.statSync(path.join(skillRoot, name)).isDirectory()).sort();
  const expected = [...SKILLS].sort();
  if (actual.join("\n") !== expected.join("\n")) {
    fail(`Skill folder mismatch.\nExpected:\n${expected.join("\n")}\nActual:\n${actual.join("\n")}`);
  }

  for (const skill of SKILLS) {
    validateSkill(skill);
  }

  for (const file of ["README.md", "LICENSE", "AGENTS.md", "CONTRIBUTING.md", "ROADMAP.md"]) {
    if (!fs.existsSync(path.join(repoRoot, file))) {
      fail(`Missing repo file: ${file}`);
    }
  }

  console.log(`Validated ${SKILLS.length} UniBench skills.`);
}

if (require.main === module) {
  try {
    main();
  } catch (error) {
    console.error(error.message);
    process.exit(1);
  }
}

