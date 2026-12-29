#!/usr/bin/env node
// verificar-ambiente.mjs — diagnóstico da skill "dimx-site-creator".
//
// Só leitura: não instala nada e não altera nenhum arquivo.
// Sem dependências: roda com qualquer Node.js 18 ou mais novo.
//
// Uso:
//   node verificar-ambiente.mjs            skills de apoio + ferramentas instaladas
//   node verificar-ambiente.mjs --contas   idem, e confere o login no GitHub e na Vercel
//
// Rede: o script em si não faz nenhuma chamada. Com --contas ele executa
// `gh auth status` e `vercel whoami`, e são esses programas que consultam o
// GitHub e a Vercel para confirmar o login.
//
// A saída é um JSON para o agente ler e traduzir para a pessoa.

import { existsSync, readdirSync, readFileSync, statSync } from 'node:fs';
import { homedir } from 'node:os';
import { basename, join } from 'node:path';
import { spawnSync } from 'node:child_process';

const SKILLS_DE_APOIO = ['frontend-design', 'ui-ux-pro-max', 'vercel-composition-patterns'];
const IGNORAR = new Set(['node_modules', '.git']);

const home = homedir();
const pastaClaude = process.env.CLAUDE_CONFIG_DIR || join(home, '.claude');
const projeto = process.cwd();

// Onde skills costumam ficar. A profundidade limita a busca para ela ser rápida.
const RAIZES = [
  { pasta: join(projeto, '.claude', 'skills'), escopo: 'projeto', profundidade: 3 },
  { pasta: join(projeto, '.agents', 'skills'), escopo: 'projeto', profundidade: 3 },
  { pasta: join(pastaClaude, 'skills'), escopo: 'global', profundidade: 4 },
  { pasta: join(home, '.agents', 'skills'), escopo: 'global', profundidade: 3 },
  { pasta: join(pastaClaude, 'plugins', 'cache'), escopo: 'plugin', profundidade: 8 },
];

function ehPasta(caminho) {
  try {
    return statSync(caminho).isDirectory(); // segue atalhos (symlinks)
  } catch {
    return false;
  }
}

// O nome oficial de uma skill é o campo "name" no cabeçalho do SKILL.md;
// a pasta pode ter outro nome (ex.: "composition-patterns").
function nomeDaSkill(pasta) {
  try {
    const inicio = readFileSync(join(pasta, 'SKILL.md'), 'utf8').slice(0, 4000);
    const cabecalho = inicio.match(/^---\r?\n([\s\S]*?)\r?\n---/);
    const achado = (cabecalho ? cabecalho[1] : inicio).match(/^name:\s*["']?([^"'\r\n]+?)["']?\s*$/m);
    return achado ? achado[1].trim() : null;
  } catch {
    return null;
  }
}

function procurarSkills({ pasta, escopo, profundidade }) {
  const achadas = [];
  if (!ehPasta(pasta)) return achadas;
  const fila = [{ pasta, nivel: 0 }];
  while (fila.length > 0) {
    const atual = fila.pop();
    if (existsSync(join(atual.pasta, 'SKILL.md'))) {
      achadas.push({ nome: nomeDaSkill(atual.pasta), pasta: atual.pasta, escopo });
      continue; // uma skill não contém outra: não precisa descer
    }
    if (atual.nivel >= profundidade) continue;
    let itens = [];
    try {
      itens = readdirSync(atual.pasta);
    } catch {
      continue;
    }
    for (const item of itens) {
      if (IGNORAR.has(item)) continue;
      const proxima = join(atual.pasta, item);
      if (ehPasta(proxima)) fila.push({ pasta: proxima, nivel: atual.nivel + 1 });
    }
  }
  return achadas;
}

function executar(comando, argumentos) {
  const r = spawnSync(comando, argumentos, {
    encoding: 'utf8',
    timeout: 15000,
    shell: process.platform === 'win32', // no Windows os comandos são arquivos .cmd
    stdio: ['ignore', 'pipe', 'pipe'],
  });
  const saida = `${r.stdout || ''}\n${r.stderr || ''}`.trim();
  return { ok: !r.error && r.status === 0, saida };
}

function versao(comando, argumentos = ['--version']) {
  const r = executar(comando, argumentos);
  if (!r.ok || !r.saida) return null;
  return r.saida.split(/\r?\n/)[0].trim();
}

function versaoDoPython() {
  const tentativas = [['python3', ['--version']], ['python', ['--version']], ['py', ['-3', '--version']]];
  for (const [comando, argumentos] of tentativas) {
    const v = versao(comando, argumentos);
    if (v && /Python 3\./.test(v)) return { comando: [comando, ...argumentos.slice(0, -1)].join(' '), versao: v };
  }
  return null;
}

// ---------- skills de apoio ----------
const encontradas = RAIZES.flatMap(procurarSkills);
const skills = {};
for (const nome of SKILLS_DE_APOIO) {
  const locais = encontradas
    .filter((s) => s.nome === nome || basename(s.pasta) === nome)
    .map((s) => ({ pasta: s.pasta, escopo: s.escopo }));
  skills[nome] = { instalada: locais.length > 0, locais };
}

// ---------- ferramentas ----------
const python = versaoDoPython();
const ferramentas = {
  node: process.version,
  npm: versao('npm'),
  git: versao('git'),
  python: python ? python.versao : null,
  comandoDoPython: python ? python.comando : null,
  gh: versao('gh'),
  vercel: versao('vercel'),
  claude: versao('claude'),
};

// ---------- contas (opcional) ----------
let contas;
if (process.argv.includes('--contas')) {
  contas = {};
  if (ferramentas.gh) {
    contas.github = { logado: executar('gh', ['auth', 'status']).ok };
  } else {
    contas.github = { logado: null, motivo: 'GitHub CLI (gh) não instalado' };
  }
  if (ferramentas.vercel) {
    const r = executar('vercel', ['whoami']);
    const linhas = r.saida.split(/\r?\n/).filter(Boolean);
    contas.vercel = { logado: r.ok, usuario: r.ok ? linhas[linhas.length - 1] : null };
  } else {
    contas.vercel = { logado: null, motivo: 'Vercel CLI não instalada (dá para usar com npx vercel)' };
  }
}

// ---------- resumo ----------
const faltando = SKILLS_DE_APOIO.filter((nome) => !skills[nome].instalada);
const avisos = [];
if (Number(process.versions.node.split('.')[0]) < 20) {
  avisos.push('Node.js antigo: confira a versão mínima exigida pelo Next.js atual antes de criar o projeto.');
}
if (!ferramentas.git) avisos.push('git não encontrado: é necessário para guardar o código e publicar.');
if (!ferramentas.python) {
  avisos.push('Python 3 não encontrado: a busca da skill ui-ux-pro-max depende dele. Peça para a pessoa instalar; não instale por conta própria.');
}

const relatorio = {
  projeto,
  skills,
  skillsFaltando: faltando,
  ferramentas,
  ...(contas ? { contas } : {}),
  avisos,
  observacao:
    'Este relatório mostra o que existe em disco. Uma skill que aparece na lista de skills da sua sessão está instalada mesmo que não apareça aqui.',
};

console.log(JSON.stringify(relatorio, null, 2));
