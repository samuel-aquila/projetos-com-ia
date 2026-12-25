#!/usr/bin/env node
// Leva as skills de .agents/skills para as ferramentas que procuram em outro lugar.
//
//   node scripts/sincronizar-skills.mjs            Claude Code e Antigravity
//   node scripts/sincronizar-skills.mjs --cursor   também cria os comandos do Cursor
//   node scripts/sincronizar-skills.mjs --conferir só procura erros
//
// O que foi gerado fica anotado em .agents/gerados.json. Só o que está nessa lista é trocado ou apagado:
// uma skill criada à mão em .claude/skills nunca é tocada.

import { cpSync, existsSync, mkdirSync, readFileSync, readdirSync, rmSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

process.chdir(join(dirname(fileURLToPath(import.meta.url)), ".."));

const FONTE = ".agents/skills";
const LISTA = ".agents/gerados.json";
const NOME = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;

const atalho = (s) => `Siga \`${FONTE}/${s.nome}/SKILL.md\` do início ao fim, usando o que veio escrito junto com o comando.\n`;

const destinos = [
  { caminho: (n) => `.claude/skills/${n}`, gerar: (s, alvo) => cpSync(`${FONTE}/${s.nome}`, alvo, { recursive: true }) },
  {
    caminho: (n) => `.agents/workflows/${n}.md`,
    gerar: (s, alvo) => writeFileSync(alvo, `---\ndescription: ${JSON.stringify(s.descricao)}\n---\n\n${atalho(s)}`),
  },
  { caminho: (n) => `.cursor/commands/${n}.md`, gerar: (s, alvo) => writeFileSync(alvo, atalho(s)), opcional: "--cursor" },
];

function lerSkill(nome) {
  const arquivo = `${FONTE}/${nome}/SKILL.md`;
  if (!existsSync(arquivo)) return { erro: `${nome}: não tem SKILL.md` };
  const [, topo] = readFileSync(arquivo, "utf8").match(/^---\r?\n(.*?)\r?\n---\r?\n/s) ?? [];
  if (!topo) return { erro: `${nome}: o arquivo precisa começar com um bloco entre ---` };
  const campo = (c) => topo.match(new RegExp(`^${c}:[ \\t]*(.+)$`, "m"))?.[1].trim().replace(/^(["'])(.*)\1$/, "$2");
  const descricao = campo("description");
  if (!NOME.test(nome)) return { erro: `${nome}: use só minúsculas, números e hífen no nome` };
  if (campo("name") !== nome) return { erro: `${nome}: "name" precisa ser igual ao nome da pasta` };
  if (!descricao || descricao.length > 1024) return { erro: `${nome}: "description" vazia ou acima de 1024 letras` };
  return { nome, descricao };
}

const lidas = readdirSync(FONTE, { withFileTypes: true }).filter((e) => e.isDirectory()).map((e) => lerSkill(e.name));
const erros = lidas.filter((s) => s.erro);
if (erros.length) {
  console.error("Nada foi alterado. Corrija:\n" + erros.map((e) => `  - ${e.erro}`).join("\n"));
  process.exit(1);
}
if (process.argv.includes("--conferir")) {
  console.log(`${lidas.length} skills sem erros.`);
  process.exit(0);
}

const antes = new Set(existsSync(LISTA) ? JSON.parse(readFileSync(LISTA, "utf8")) : []);
const agora = [];
for (const { caminho, gerar, opcional } of destinos) {
  for (const skill of lidas) {
    const alvo = caminho(skill.nome);
    // Um destino opcional continua em dia depois de ligado uma vez.
    if (opcional && !process.argv.includes(opcional) && !antes.has(alvo)) continue;
    if (existsSync(alvo) && !antes.has(alvo)) {
      console.warn(`Mantido, pois não foi gerado aqui: ${alvo}`);
      continue;
    }
    rmSync(alvo, { recursive: true, force: true });
    mkdirSync(dirname(alvo), { recursive: true });
    gerar(skill, alvo);
    agora.push(alvo);
  }
}

// Skill removida ou renomeada: apaga a versão gerada, e só se o caminho for mesmo de um destino conhecido.
const conhecido = (p) => destinos.some((d) => [p.split("/").pop().replace(/\.md$/, "")].some((n) => NOME.test(n) && d.caminho(n) === p));
for (const velho of antes) if (!agora.includes(velho) && conhecido(velho)) rmSync(velho, { recursive: true, force: true });

writeFileSync(LISTA, JSON.stringify(agora.sort(), null, 2) + "\n");
console.log(`${lidas.length} skills prontas: ${lidas.map((s) => `/${s.nome}`).join(" ")}`);
