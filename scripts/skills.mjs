// SPDX-License-Identifier: MIT
// Usage: node scripts/skills.mjs check | roles
//   check  validate every SKILL.md and the README role map
//   roles  regenerate the README role map from promoted skills' metadata.roles

import { readFileSync, writeFileSync, readdirSync, existsSync, statSync } from "node:fs";
import { join, relative, sep } from "node:path";
import { parse } from "yaml"; // same parser the `skills` installer uses

const ROOT = new URL("..", import.meta.url).pathname;
const SKILLS = join(ROOT, "skills");
const DRAFTS = join(SKILLS, "in-progress");
const README = join(ROOT, "README.md");
const ROLES_FILE = join(ROOT, ".agents", "proposed-roles.md");
const MAX_PROMOTED = 12;
const NAME_RE = /^[a-z0-9]+(-[a-z0-9]+)*$/;
const START = "<!-- role-map:start -->";
const END = "<!-- role-map:end -->";

const errors = [];
const warnings = [];

function findSkillFiles(dir) {
  const out = [];
  for (const entry of readdirSync(dir)) {
    const p = join(dir, entry);
    if (statSync(p).isDirectory()) out.push(...findSkillFiles(p));
    else if (entry === "SKILL.md") out.push(p);
  }
  return out;
}

function frontmatter(file) {
  const m = readFileSync(file, "utf8").match(/^---\r?\n([\s\S]*?)\r?\n---/);
  if (!m) return null;
  try {
    return parse(m[1]) ?? {};
  } catch (e) {
    errors.push(`${rel(file)}: frontmatter is not valid YAML (${e.message.split("\n")[0]})`);
    return null;
  }
}

const rel = (p) => relative(ROOT, p);
const isTrue = (v) => v === true || v === "true" || v === "1";
const splitRoles = (v) => String(v ?? "").split(",").map((r) => r.trim()).filter(Boolean);

function loadSkills() {
  if (existsSync(join(ROOT, "SKILL.md"))) {
    errors.push("SKILL.md at the repo root hides every other skill from the installer; remove it");
  }
  const skills = [];
  for (const file of findSkillFiles(SKILLS)) {
    const parts = relative(SKILLS, file).split(sep); // [name, SKILL.md] or [in-progress, name, SKILL.md]
    let kind;
    if (parts.length === 2 && parts[0] !== "in-progress") kind = "promoted";
    else if (parts.length === 3 && parts[0] === "in-progress") kind = "draft";
    else {
      errors.push(`${rel(file)}: skills go in skills/<name>/ or skills/in-progress/<name>/`);
      continue;
    }
    const folder = parts[parts.length - 2];
    const fm = frontmatter(file);
    if (!fm) {
      if (!errors.some((e) => e.startsWith(rel(file)))) errors.push(`${rel(file)}: missing frontmatter`);
      continue;
    }
    skills.push({ file, kind, folder, fm });
  }
  return skills;
}

function check() {
  const skills = loadSkills();
  const proposed = existsSync(ROLES_FILE)
    ? [...readFileSync(ROLES_FILE, "utf8").matchAll(/^- `([^`]+)`/gm)].map((m) => m[1])
    : [];
  const readme = readFileSync(README, "utf8");
  const seen = new Map();

  for (const { file, kind, folder, fm } of skills) {
    const where = rel(file);
    const { name, description, metadata = {} } = fm;
    if (!name) errors.push(`${where}: missing name`);
    else {
      if (name !== folder) errors.push(`${where}: name "${name}" must equal folder name "${folder}"`);
      if (!NAME_RE.test(name) || name.length > 64)
        errors.push(`${where}: name must be lowercase letters, digits and single hyphens, at most 64 characters`);
      if (seen.has(name)) errors.push(`${where}: name "${name}" is also used by ${seen.get(name)}`);
      seen.set(name, where);
    }
    if (!description) errors.push(`${where}: missing description`);
    else if (String(description).length > 1024) errors.push(`${where}: description is over 1024 characters`);
    if (!existsSync(join(file, "..", "evals.md")) && kind === "promoted")
      errors.push(`${where}: promoted skills need evals.md`);

    if (kind === "draft" && !isTrue(metadata.internal))
      errors.push(`${where}: drafts must set metadata.internal: "true"`);
    if (kind === "promoted") {
      if (isTrue(metadata.internal)) errors.push(`${where}: promoted skills must not set metadata.internal`);
      const roles = splitRoles(metadata.roles);
      if (!roles.length) errors.push(`${where}: promoted skills need metadata.roles`);
      for (const r of roles)
        if (!proposed.includes(r)) warnings.push(`${where}: role "${r}" is not in .agents/proposed-roles.md`);
      if (!readme.includes(`skills/${folder}/SKILL.md`))
        errors.push(`${where}: promoted skill is not linked in README.md`);
    }
  }

  const promoted = skills.filter((s) => s.kind === "promoted").length;
  if (promoted > MAX_PROMOTED)
    errors.push(`${promoted} promoted skills; the limit is ${MAX_PROMOTED}. Retire or merge one first`);

  if (currentRoleMap(readme) !== roleMap(skills))
    errors.push("README role map is out of date; run `npm run roles`");

  for (const w of warnings) console.warn(`warning: ${w}`);
  for (const e of errors) console.error(`error: ${e}`);
  const drafts = skills.length - promoted;
  console.log(`${promoted} promoted, ${drafts} draft, ${errors.length} errors, ${warnings.length} warnings`);
  process.exit(errors.length ? 1 : 0);
}

function roleMap(skills) {
  const byRole = new Map();
  for (const s of skills.filter((s) => s.kind === "promoted")) {
    for (const r of splitRoles(s.fm.metadata?.roles)) {
      if (!byRole.has(r)) byRole.set(r, []);
      byRole.get(r).push(s.folder);
    }
  }
  const lines = ["_Generated by `npm run roles` from each promoted skill's `metadata.roles`._", ""];
  if (!byRole.size) lines.push("No promoted skills yet.");
  for (const r of [...byRole.keys()].sort()) {
    const links = byRole.get(r).sort().map((n) => `[\`${n}\`](./skills/${n}/SKILL.md)`);
    lines.push(`- **${r}**: ${links.join(", ")}`);
  }
  return lines.join("\n");
}

function currentRoleMap(readme) {
  const i = readme.indexOf(START);
  const j = readme.indexOf(END);
  if (i < 0 || j < 0) return null;
  return readme.slice(i + START.length, j).trim();
}

function writeRoles() {
  const skills = loadSkills();
  const readme = readFileSync(README, "utf8");
  const i = readme.indexOf(START);
  const j = readme.indexOf(END);
  if (i < 0 || j < 0) {
    console.error(`README.md needs ${START} and ${END} markers`);
    process.exit(1);
  }
  writeFileSync(README, `${readme.slice(0, i + START.length)}\n${roleMap(skills)}\n${readme.slice(j)}`);
  console.log("README role map updated");
}

const cmd = process.argv[2];
if (cmd === "check") check();
else if (cmd === "roles") writeRoles();
else {
  console.error("usage: node scripts/skills.mjs check | roles");
  process.exit(1);
}
