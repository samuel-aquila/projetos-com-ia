#!/usr/bin/env node
// Cria um projeto novo a partir deste kit.
//
//   node novo-projeto.mjs                              pergunta tudo
//   node novo-projeto.mjs "Meu App" --pequeno          pasta padrão: ao lado deste repositório
//   node novo-projeto.mjs "Meu App" --grande --pasta ~/projetos/meu-app
//
// Projeto grande = base/ + grande/arquivos/ (novos) + grande/acrescimos/ (texto somado aos da base).

import { spawnSync } from "node:child_process";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { createInterface } from "node:readline/promises";
import { fileURLToPath } from "node:url";
import { parseArgs } from "node:util";

const KIT = path.dirname(fileURLToPath(import.meta.url));
const TAG = "restauracao-setup";

function sair(msg) {
  console.error(`\nErro: ${msg}`);
  process.exit(1);
}

function git(cwd, ...args) {
  const r = spawnSync("git", args, { cwd, encoding: "utf8" });
  if (r.error) sair("este script precisa do git instalado.");
  return { ok: r.status === 0, out: r.stdout.trim(), err: r.stderr.trim() };
}

function gitOuSair(cwd, ...args) {
  const r = git(cwd, ...args);
  if (!r.ok) sair(`git ${args[0]} falhou em ${cwd}:\n${r.err || r.out}`);
  return r.out;
}

const slug = (s) =>
  s.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "");

const expandir = (p) => path.resolve(p.replace(/^~(?=$|\/)/, os.homedir()));

function listar(dir, rel = "") {
  return fs.readdirSync(path.join(dir, rel), { withFileTypes: true }).flatMap((e) => {
    const r = path.join(rel, e.name);
    return e.isDirectory() ? listar(dir, r) : [r];
  });
}

function vazia(dir) {
  if (!fs.existsSync(dir)) return true;
  return fs.statSync(dir).isDirectory() && fs.readdirSync(dir).length === 0;
}

// --- Entrada ---------------------------------------------------------------

let opts;
try {
  opts = parseArgs({
    allowPositionals: true,
    options: {
      pasta: { type: "string" },
      pequeno: { type: "boolean" },
      grande: { type: "boolean" },
      ajuda: { type: "boolean", short: "h" },
    },
  });
} catch (e) {
  sair(`${e.message}\nVeja: node novo-projeto.mjs --ajuda`);
}
const { values, positionals } = opts;

if (values.ajuda) {
  console.log('Uso: node novo-projeto.mjs ["Nome"] [--pequeno | --grande] [--pasta CAMINHO]\nSem opções, pergunta tudo.');
  process.exit(0);
}
if (values.pequeno && values.grande) sair("escolha só um: --pequeno ou --grande.");
if (positionals.length > 1) sair("coloque o nome entre aspas.");

let nome = positionals[0]?.trim();
let porte = values.grande ? "grande" : values.pequeno ? "pequeno" : null;
let pasta = values.pasta;

if (!nome || !porte) {
  if (!process.stdin.isTTY) sair("sem terminal interativo, informe o nome e --pequeno ou --grande.");
  const rl = createInterface({ input: process.stdin, output: process.stdout });
  process.on("uncaughtException", (e) => {
    if (e?.code !== "ABORT_ERR") throw e;
    console.log("\nCancelado. Nada foi criado.");
    process.exit(130);
  });
  while (!nome) nome = (await rl.question("Nome do projeto: ")).trim();
  if (!pasta) {
    const padrao = path.join(path.dirname(KIT), slug(nome));
    pasta = (await rl.question(`Pasta [${padrao}]: `)).trim() || padrao;
  }
  if (!porte) {
    console.log("\nEscolha grande se tiver vários módulos, dinheiro, dados sensíveis ou muitos usuários.");
    while (!porte) {
      const r = (await rl.question("Tamanho, pequeno ou grande [p/g]: ")).trim().toLowerCase();
      porte = { p: "pequeno", pequeno: "pequeno", g: "grande", grande: "grande" }[r] ?? null;
    }
  }
  rl.close();
}

if (/[\r\n<>]/.test(nome)) sair("o nome não pode ter quebra de linha nem < >.");
if (!pasta && !slug(nome)) sair("o nome não gera uma pasta válida; informe --pasta.");
const destino = expandir(pasta || path.join(path.dirname(KIT), slug(nome)));

// --- Conferências, antes de escrever qualquer coisa ------------------------

if (destino === KIT || destino.startsWith(KIT + path.sep)) sair("escolha uma pasta fora do repositório do kit.");
if (!vazia(destino)) sair(`${destino} já existe e não está vazia. Nada foi alterado.`);
if (!git(KIT, "config", "--global", "user.name").out || !git(KIT, "config", "--global", "user.email").out) {
  sair('falta dizer ao git quem assina os commits. Rode, com os seus dados:\n  git config --global user.name "Maria Silva"\n  git config --global user.email "maria@exemplo.com"');
}

// --- Montagem --------------------------------------------------------------

const arquivos = new Map(); // caminho relativo -> conteúdo
const somar = (dir, usar) => {
  for (const rel of listar(dir)) usar(rel, fs.readFileSync(path.join(dir, rel), "utf8"));
};

somar(path.join(KIT, "base"), (rel, txt) => arquivos.set(rel, txt));
if (porte === "grande") {
  somar(path.join(KIT, "grande", "arquivos"), (rel, txt) => {
    if (arquivos.has(rel)) sair(`grande/arquivos/${rel} repete um arquivo da base. Use grande/acrescimos/.`);
    arquivos.set(rel, txt);
  });
  somar(path.join(KIT, "grande", "acrescimos"), (rel, txt) => {
    if (!arquivos.has(rel)) sair(`grande/acrescimos/${rel} não tem arquivo correspondente na base.`);
    arquivos.set(rel, `${arquivos.get(rel).trimEnd()}\n\n${txt}`);
  });
}
arquivos.set(path.join(".agents", "LICENCA-DO-KIT.txt"), fs.readFileSync(path.join(KIT, "LICENSE"), "utf8"));

const agora = new Date();
const data = [agora.getFullYear(), agora.getMonth() + 1, agora.getDate()].map((n) => String(n).padStart(2, "0")).join("-");
const campos = { NOME: nome, PORTE: porte, DATA: data };

for (const [rel, bruto] of arquivos) {
  // Trechos <!-- pequeno --> ... <!-- /pequeno --> só existem no projeto pequeno.
  const txt = bruto
    .replace(/^<!-- pequeno -->\n([\s\S]*?)^<!-- \/pequeno -->\n/gm, (_, miolo) => (porte === "pequeno" ? miolo : ""))
    .replace(/\n{3,}/g, "\n\n")
    .replace(/\{\{(NOME|PORTE|DATA)\}\}/g, (_, c) => campos[c]);
  const alvo = path.join(destino, rel);
  fs.mkdirSync(path.dirname(alvo), { recursive: true });
  fs.writeFileSync(alvo, txt);
  if (rel.startsWith(".githooks")) fs.chmodSync(alvo, 0o755);
}

const sync = spawnSync(process.execPath, [path.join(destino, "scripts", "sincronizar-skills.mjs")], { cwd: destino, encoding: "utf8" });
if (sync.status !== 0) sair(`a sincronização das skills falhou:\n${sync.stdout}${sync.stderr}`);

gitOuSair(destino, "init", "-q", "-b", "main");
gitOuSair(destino, "config", "core.hooksPath", ".githooks"); // tira a assinatura das IAs dos commits
gitOuSair(destino, "add", "-A");
gitOuSair(destino, "commit", "-q", "-m", "chore: estrutura inicial do projeto");
gitOuSair(destino, "tag", TAG);

console.log(`
Projeto ${porte} criado em ${destino}
Git iniciado, com o ponto de restauração ${TAG}. Nada foi enviado para a internet.

Próximos passos:
  1. cd "${destino}"
  2. Abra a sua IA (ex.: claude)
  3. Digite /setup   (no Codex: $setup)
`);
