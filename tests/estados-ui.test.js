// @vitest-environment jsdom
// Estados da UI (A95): carregando (placeholder até o 1º render), vazio
// (nenhum gap / sem respostas) e erro (importação inválida com toast e
// recuperação — a tela continua utilizável). Executa src/main.js de
// verdade sobre o corpo real do index.html.
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { beforeAll, describe, expect, it } from 'vitest';
import { PERGUNTAS, exportarJSON } from '../src/lib/diagnostic.js';

const html = readFileSync(join(process.cwd(), 'index.html'), 'utf8');

beforeAll(async () => {
  // Sem sanitização por regex (CodeQL js/bad-tag-filter +
  // js/incomplete-multi-character-sanitization, 17/12): o parser
  // do DOM remove os elementos <script> de verdade, em qualquer
  // caixa/forma, antes de montar o corpo real do index.html.
  const doc = new DOMParser().parseFromString(html, 'text/html');
  doc.querySelectorAll('script').forEach((s) => s.remove());
  document.body.innerHTML = doc.body.innerHTML;
  // empresa com tudo "sim": estado vazio de gaps
  const respostas = Object.fromEntries(PERGUNTAS.map((p) => [p.id, 'sim']));
  localStorage.setItem('idade-pronta-v1', exportarJSON([
    { id: 'demo-estados', nome: 'Empresa Estados Demo', tipo: 'outro', respostas },
  ]));
  await import('../src/main.js');
});

describe('estados da UI — carregando, vazio, erro (A95)', () => {
  it('carregando: placeholder com aria-busy no HTML, substituído no render', () => {
    expect(html).toContain('class="carregando"');
    expect(html).toContain('Carregando o Idade Pronta');
    expect(html).toContain('aria-busy="true"');
    expect(document.querySelector('.carregando')).toBeNull();
    expect(document.querySelector('h1')).not.toBeNull();
  });

  it('vazio: nenhum gap quando tudo está "sim", com próxima ação', () => {
    expect(document.body.textContent).toContain('Nenhum gap');
    expect(document.body.textContent).toContain('Mantenha as evidências');
  });

  it('erro: importação inválida mostra erro e mantém a tela utilizável', () => {
    const ta = document.getElementById('importar');
    ta.value = '{json quebrado';
    const botao = [...document.querySelectorAll('button')].find((b) => b.textContent === 'Importar');
    botao.click();
    expect(document.getElementById('toast').textContent).toContain('JSON inválido');
    // recuperação: diagnóstico continua montado e respondível
    expect(document.querySelector('button[data-pergunta="q1"][data-valor="sim"]')).not.toBeNull();
  });
});
