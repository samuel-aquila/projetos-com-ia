#!/usr/bin/env node
// Sincroniza as skills de .agents/skills (fonte única) para as ferramentas que não leem essa pasta:
//   - Claude Code  -> .claude/skills/<nome>/          (cópia da pasta inteira)
//   - Antigravity  -> .agents/workflows/<nome>.md     (comando /nome que aponta para a skill)
//   - Cursor       -> .cursor/commands/<nome>.md      (só com --cursor; o Cursor já lê .agents/skills)
// Também valida o SKILL.md de cada skill (padrão Agent Skills).
//
// Uso:  node scripts/sync-agentes.mjs [--cursor] [--check]
//   --check  só valida, não escreve nada (útil antes de um commit)

import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const [major] = process.versions.node.split(".").map(Number);
if (major < 18) {
  console.error(`Node ${process.versions.node} detectado. Use Node 18 ou mais novo.`);
  process.exit(1);
}

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const SRC = path.join(ROOT, ".agents", "skills");
const DEST_CLAUDE = path.join(ROOT, ".claude", "skills");
const DEST_WORKFLOWS = path.join(ROOT, ".agents", "workflows");
const DEST_CURSOR = path.join(ROOT, ".cursor", "commands");
const MARKER_FILE = ".gerado-pelo-sync";
const MARKER_TEXT = "gerado por scripts/sync-agentes.mjs";

const args = new Set(process.argv.slice(2));
const withCursor = args.has("--cursor");
const checkOnly = args.has("--check");

const rel = (p) => path.relative(ROOT, p).split(path.sep).join("/");

function parseFrontmatter(text) {
  const lines = text.replace(/^﻿/, "").split(/\r?\n/);
  if (lines[0].trim() !== "---") return null;
  const end = lines.indexOf("---", 1);
  const endIdx = end === -1 ? lines.findIndex((l, i) => i > 0 && l.trim() === "---") : end;
  if (endIdx === -1) return null;
  const data = {};
  for (const line of lines.slice(1, endIdx)) {
    const m = line.match(/^([A-Za-z0-9_-]+):\s*(.*)$/);
    if (!m) continue;
    let value = m[2].trim();
    if ((value.startsWith('"') && value.endsWith('"')) || (value.startsWith("'") && value.endsWith("'"))) {
      value = value.slice(1, -1);
    }
    data[m[1]] = value;
  }
  return data;
}

function loadSkills() {
  if (!fs.existsSync(SRC)) {
    console.error(`Pasta ${rel(SRC)} não encontrada. Rode este script na raiz do projeto do kit.`);
    process.exit(1);
  }
  const skills = [];
  const errors = [];
  for (const entry of fs.readdirSync(SRC, { withFileTypes: true })) {
    if (!entry.isDirectory() || entry.name.startsWith(".")) continue;
    const dir = path.join(SRC, entry.name);
    const file = path.join(dir, "SKILL.md");
    if (!fs.existsSync(file)) {
      errors.push(`${rel(dir)}: falta o arquivo SKILL.md`);
      continue;
    }
    const fm = parseFrontmatter(fs.readFileSync(file, "utf8"));
    const problems = [];
    if (!fm) problems.push("frontmatter (bloco entre ---) ausente ou mal formado");
    else {
      if (!fm.name) problems.push("campo 'name' ausente");
      else {
        if (!/^[a-z0-9]+(-[a-z0-9]+)*$/.test(fm.name)) problems.push("'name' deve ter só minúsculas, números e hífens");
        if (fm.name.length > 64) problems.push("'name' com mais de 64 caracteres");
        if (fm.name !== entry.name) problems.push(`'name' (${fm.name}) diferente do nome da pasta (${entry.name})`);
      }
      if (!fm.description) problems.push("campo 'description' ausente");
      else if (fm.description.length > 1024) problems.push("'description' com mais de 1024 caracteres");
    }
    if (problems.length) errors.push(`${rel(file)}: ${problems.join("; ")}`);
    else skills.push({ name: fm.name, description: fm.description, dir });
  }
  return { skills, errors };
}

function pointerBody(skill) {
  return [
    `<!-- ${MARKER_TEXT} — não edite. Edite .agents/skills/${skill.name}/SKILL.md e rode o sync. -->`,
    "",
    `Leia o arquivo \`.agents/skills/${skill.name}/SKILL.md\` inteiro e siga as instruções dele.`,
    "Use como entrada o que o usuário escreveu junto com este comando, se houver.",
    "",
  ].join("\n");
}

function isGeneratedFile(file) {
  try {
    return fs.readFileSync(file, "utf8").includes(MARKER_TEXT);
  } catch {
    return false;
  }
}

function syncClaude(skills) {
  fs.mkdirSync(DEST_CLAUDE, { recursive: true });
  const names = new Set(skills.map((s) => s.name));
  const report = [];
  for (const skill of skills) {
    const target = path.join(DEST_CLAUDE, skill.name);
    if (fs.existsSync(target) && !fs.existsSync(path.join(target, MARKER_FILE))) {
      report.push(`  ! ${rel(target)} já existe e não foi gerada pelo sync: mantida como está`);
      continue;
    }
    fs.rmSync(target, { recursive: true, force: true });
    fs.cpSync(skill.dir, target, { recursive: true });
    fs.writeFileSync(path.join(target, MARKER_FILE), `${MARKER_TEXT}. Fonte: .agents/skills/${skill.name}/\n`);
  }
  for (const entry of fs.readdirSync(DEST_CLAUDE, { withFileTypes: true })) {
    const target = path.join(DEST_CLAUDE, entry.name);
    if (entry.isDirectory() && !names.has(entry.name) && fs.existsSync(path.join(target, MARKER_FILE))) {
      fs.rmSync(target, { recursive: true, force: true });
      report.push(`  - removida cópia antiga ${rel(target)}`);
    }
  }
  return report;
}

function syncPointers(skills, destDir, withFrontmatter) {
  fs.mkdirSync(destDir, { recursive: true });
  const names = new Set(skills.map((s) => s.name));
  const report = [];
  for (const skill of skills) {
    const file = path.join(destDir, `${skill.name}.md`);
    if (fs.existsSync(file) && !isGeneratedFile(file)) {
      report.push(`  ! ${rel(file)} já existe e não foi gerado pelo sync: mantido como está`);
      continue;
    }
    const description = skill.description.replace(/"/g, "'");
    const header = withFrontmatter ? `---\ndescription: "${description}"\n---\n\n` : `# /${skill.name}\n\n`;
    fs.writeFileSync(file, header + pointerBody(skill));
  }
  for (const entry of fs.readdirSync(destDir, { withFileTypes: true })) {
    const file = path.join(destDir, entry.name);
    if (entry.isFile() && entry.name.endsWith(".md") && !names.has(entry.name.slice(0, -3)) && isGeneratedFile(file)) {
      fs.rmSync(file);
      report.push(`  - removido comando antigo ${rel(file)}`);
    }
  }
  return report;
}

const { skills, errors } = loadSkills();

console.log(`Skills encontradas em ${rel(SRC)}: ${skills.length}`);
for (const s of skills) console.log(`  ✓ ${s.name}`);
if (errors.length) {
  console.log("\nProblemas (estas skills não foram sincronizadas):");
  for (const e of errors) console.log(`  ✗ ${e}`);
}

if (checkOnly) {
  process.exit(errors.length ? 1 : 0);
}

const notes = [
  ...syncClaude(skills),
  ...syncPointers(skills, DEST_WORKFLOWS, true),
  ...(withCursor ? syncPointers(skills, DEST_CURSOR, false) : []),
];

console.log("\nGerado:");
console.log(`  ${rel(DEST_CLAUDE)}/   (Claude Code)`);
console.log(`  ${rel(DEST_WORKFLOWS)}/  (comandos / do Antigravity)`);
if (withCursor) console.log(`  ${rel(DEST_CURSOR)}/  (comandos / do Cursor)`);
if (notes.length) {
  console.log("\nObservações:");
  for (const n of notes) console.log(n);
}
console.log("\nCodex e Cursor leem .agents/skills direto. Pronto.");
process.exit(errors.length ? 1 : 0);
