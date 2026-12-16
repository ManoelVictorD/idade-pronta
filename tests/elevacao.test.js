// Elevação 16/12/2026 — propriedades (seed fixo), bordas inválidas,
// exportação adversarial, axe, snapshot, performance e frescor de datas.
import { readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import { JSDOM } from 'jsdom';
import axe from 'axe-core';
import {
  EMPRESAS_DEMO, FASES, FISCALIZACAO, PERGUNTAS, PRAZO_FINAL, calcularScore,
  checklistCSV, checklistMarkdown, dataValidaISO, diasEntre, exportarJSON,
  gerarChecklist, listarGaps, nivelProntidao, planoDeAcao, textoSeguro,
  validarImportacao,
} from '../src/lib/diagnostic.js';

function rng(seed) {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}
const VALORES = ['sim', 'parcial', 'nao', 'na', undefined, 'lixo', 42, null];

describe('propriedades — score/gaps sob qualquer entrada (seed fixo)', () => {
  it('score e cobertura sempre em 0–100; gaps = perguntas não-sim/não-na', () => {
    const rand = rng(20261216);
    for (let rodada = 0; rodada < 500; rodada++) {
      const respostas = {};
      for (const p of PERGUNTAS) {
        const v = VALORES[Math.floor(rand() * VALORES.length)];
        if (v !== undefined) respostas[p.id] = v;
      }
      const s = calcularScore(respostas);
      expect(s.score).toBeGreaterThanOrEqual(0); expect(s.score).toBeLessThanOrEqual(100);
      expect(s.cobertura).toBeGreaterThanOrEqual(0); expect(s.cobertura).toBeLessThanOrEqual(100);
      const gaps = listarGaps(respostas);
      for (const g of gaps) expect(['sim', 'na']).not.toContain(respostas[g.id]);
      expect(gaps.length).toBe(PERGUNTAS.filter((p) => !['sim', 'na'].includes(respostas[p.id])).length);
      // monotonicidade local: virar um gap para sim nunca derruba o score
      if (gaps.length) {
        const melhor = calcularScore({ ...respostas, [gaps[0].id]: 'sim' });
        expect(melhor.score).toBeGreaterThanOrEqual(s.score);
      }
    }
  });
  it('roundtrip export/import preserva empresas e respostas válidas', () => {
    const v = validarImportacao(JSON.parse(exportarJSON(EMPRESAS_DEMO)));
    expect(v.ok).toBe(true);
    expect(v.empresas).toHaveLength(EMPRESAS_DEMO.length);
  });
});

describe('bordas inválidas — nunca classificação inventada', () => {
  it('nivelProntidao com NaN/fora da faixa = incompleto', () => {
    for (const [score, cob] of [[NaN, 100], [100, NaN], [-1, 100], [101, 100], [50, 101], [Infinity, 100]]) {
      expect(nivelProntidao(score, cob).id).toBe('incompleto');
    }
  });
  it('datas de calendário real, sem rollover', () => {
    expect(dataValidaISO('2027-02-30')).toBe(false);
    expect(dataValidaISO(PRAZO_FINAL)).toBe(true);
    expect(diasEntre('2027-02-30', PRAZO_FINAL)).toBeNull();
    expect(diasEntre(PRAZO_FINAL, FISCALIZACAO)).toBe(1);
    expect(planoDeAcao({}, '2027-02-30').fases).toHaveLength(4); // cai para hoje, não quebra
  });
  it('frescor: fases crescentes até o prazo, fiscalização no dia seguinte', () => {
    const prazos = FASES.map((f) => f.prazo);
    expect(prazos).toEqual([...prazos].sort());
    expect(prazos.at(-1)).toBe(PRAZO_FINAL);
    expect(PRAZO_FINAL < FISCALIZACAO).toBe(true);
  });
});

describe('exportação adversarial', () => {
  it('CSV: formula injection neutralizada em qualquer campo', () => {
    const forjado = {
      empresa: 'E', tipo: 'T', riscoBase: 'alto', score: 0, cobertura: 0,
      nivel: 'Crítico', prazoFinal: PRAZO_FINAL,
      itens: [{ id: '=cmd', dimensao: '@x', status: '+y', pergunta: '=HYPERLINK("x")', acao: '-z' }],
    };
    const csv = checklistCSV(forjado);
    expect(csv).not.toContain('"=cmd"');
    expect(csv).toContain('"\'=cmd"');
    expect(csv).toContain('"\'=HYPERLINK');
  });
  it('markdown: tipo/nível forjados não injetam link', () => {
    const c = gerarChecklist('Empresa', 'jogos', {});
    const md = checklistMarkdown({ ...c, tipo: '[x](https://evil.exemplo)', nivel: '# Título' });
    expect(md).not.toContain('[x](https://evil.exemplo)');
    expect(md).not.toContain('Nível: # Título');
  });
  it('textoSeguro remove bidi e não parte emoji', () => {
    expect(textoSeguro('a\u202Eevil\u2066b')).toBe('aevilb');
    expect(textoSeguro('😀😀😀', 2)).toBe('😀😀');
  });
});

describe('integração, snapshot, performance, axe', () => {
  it('snapshot estrutural do checklist demo', () => {
    const md = checklistMarkdown(gerarChecklist('Conecta Demo (rede social)', 'rede-social', EMPRESAS_DEMO[0].respostas));
    expect(md).toMatchSnapshot();
  });
  it('performance: 10k scores dentro do orçamento', () => {
    const respostas = Object.fromEntries(PERGUNTAS.map((p) => [p.id, 'parcial']));
    const t0 = performance.now();
    for (let i = 0; i < 10_000; i++) calcularScore(respostas);
    expect(performance.now() - t0).toBeLessThan(2000);
  });
  it('index.html sem violações axe (documento estático)', async () => {
    const html = readFileSync(new URL('../index.html', import.meta.url), 'utf8');
    const dom = new JSDOM(html, { url: 'https://exemplo.local/' });
    const resultado = await axe.run(dom.window.document.documentElement, {
      rules: { 'color-contrast': { enabled: false } },
    });
    expect(resultado.violations.map((v) => v.id)).toEqual([]);
    expect(dom.window.document.documentElement.lang).toBe('pt-BR');
  });
});
