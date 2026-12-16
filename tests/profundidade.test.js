// Profundidade (auditoria 13/12, frente 3): fronteiras de nível/score,
// integridade do questionário, plano por fase, exportações e importação
// adversarial — comportamentos que a suíte original não exercitava.
import { describe, it, expect } from 'vitest';
import {
  PERGUNTAS, DIMENSOES, TIPOS_SERVICO, EMPRESAS_DEMO, FASES,
  calcularScore, nivelProntidao, listarGaps, planoDeAcao, diasEntre,
  gerarChecklist, checklistMarkdown, checklistCSV, validarImportacao,
  exportarJSON, normalizarRespostas, riscoDoServico, tipoValido, textoSeguro,
} from '../src/lib/diagnostic.js';

const todas = (v) => Object.fromEntries(PERGUNTAS.map((p) => [p.id, v]));

describe('integridade do modelo de diagnóstico', () => {
  it('perguntas: ids únicos, dimensão existente, peso e fase válidos, textos presentes', () => {
    expect(new Set(PERGUNTAS.map((p) => p.id)).size).toBe(PERGUNTAS.length);
    const dims = new Set(DIMENSOES.map((d) => d.id));
    for (const p of PERGUNTAS) {
      expect(dims.has(p.dim), p.id).toBe(true);
      expect(p.peso).toBeGreaterThan(0);
      expect([1, 2, 3]).toContain(p.fase);
      expect(p.texto.length).toBeGreaterThan(10);
      expect(p.acao.length).toBeGreaterThan(10);
    }
    // Toda dimensão tem ao menos uma pergunta (score por dimensão não é vazio por desenho)
    for (const d of DIMENSOES) expect(PERGUNTAS.some((p) => p.dim === d.id), d.id).toBe(true);
  });
  it('tipos de serviço: ids únicos e risco-base conhecido', () => {
    expect(new Set(TIPOS_SERVICO.map((t) => t.id)).size).toBe(TIPOS_SERVICO.length);
    for (const t of TIPOS_SERVICO) {
      expect(['baixo', 'medio', 'alto']).toContain(t.riscoBase);
      expect(tipoValido(t.id)).toBe(true);
      expect(riscoDoServico(t.id)).toBe(t.riscoBase);
    }
    expect(tipoValido('')).toBe(false);
    expect(tipoValido(null)).toBe(false);
    expect(tipoValido(42)).toBe(false);
  });
  it('empresas demo passam na própria validação de importação', () => {
    const v = validarImportacao(JSON.parse(exportarJSON(EMPRESAS_DEMO)));
    expect(v.ok).toBe(true);
    expect(v.empresas).toHaveLength(EMPRESAS_DEMO.length);
  });
  it('fases em ordem cronológica terminando no prazo final', () => {
    const prazos = FASES.map((f) => f.prazo);
    expect([...prazos].sort()).toEqual(prazos);
    expect(prazos.at(-1)).toBe('2027-03-17');
  });
});

describe('score — fronteiras e monotonicidade', () => {
  it('cobertura conta só respondidas aplicáveis; tudo n/a não infla cobertura', () => {
    const s = calcularScore(todas('na'));
    expect(s.respondidas).toBe(0);
    expect(s.cobertura).toBe(0);
    expect(s.score).toBe(0);
  });
  it('melhorar qualquer resposta nunca derruba o score', () => {
    const base = todas('nao');
    const s0 = calcularScore(base).score;
    for (const p of PERGUNTAS) {
      expect(calcularScore({ ...base, [p.id]: 'parcial' }).score).toBeGreaterThanOrEqual(s0);
      expect(calcularScore({ ...base, [p.id]: 'sim' }).score)
        .toBeGreaterThanOrEqual(calcularScore({ ...base, [p.id]: 'parcial' }).score);
    }
  });
  it('score fica sempre entre 0 e 100 em combinações extremas', () => {
    for (const v of ['sim', 'parcial', 'nao']) {
      const s = calcularScore(todas(v));
      expect(s.score).toBeGreaterThanOrEqual(0);
      expect(s.score).toBeLessThanOrEqual(100);
      for (const d of Object.values(s.porDimensao)) {
        expect(d.score).toBeGreaterThanOrEqual(0);
        expect(d.score).toBeLessThanOrEqual(100);
      }
    }
  });
  it('resposta com caixa errada ou tipo errado é ignorada, não vira sim', () => {
    expect(normalizarRespostas({ q1: 'SIM', q2: 'Sim', q3: true, q4: 1 })).toEqual({});
    expect(normalizarRespostas('sim')).toEqual({});
    expect(normalizarRespostas(undefined)).toEqual({});
  });
  it('chaves estranhas (proto/constructor) não poluem nem contam', () => {
    const r = JSON.parse('{"q1":"sim","__proto__":{"poluido":true},"constructor":"sim"}');
    expect(normalizarRespostas(r)).toEqual({ q1: 'sim' });
    expect({}.poluido).toBeUndefined();
  });
});

describe('nível de prontidão — fronteiras exatas', () => {
  it('cobertura 49 é incompleto mesmo com score 100; 50 já classifica', () => {
    expect(nivelProntidao(100, 49).id).toBe('incompleto');
    expect(nivelProntidao(100, 50).id).toBe('avancado');
  });
  it('pronto exige score >= 85 E cobertura >= 80', () => {
    expect(nivelProntidao(85, 80).id).toBe('pronto');
    expect(nivelProntidao(84, 100).id).toBe('avancado');
    expect(nivelProntidao(85, 79).id).toBe('avancado');
  });
  it('faixas 60/35 nas fronteiras', () => {
    expect(nivelProntidao(60, 100).id).toBe('avancado');
    expect(nivelProntidao(59, 100).id).toBe('em-andamento');
    expect(nivelProntidao(35, 100).id).toBe('em-andamento');
    expect(nivelProntidao(34, 100).id).toBe('critico');
    expect(nivelProntidao(0, 100).id).toBe('critico');
  });
});

describe('gaps e plano de ação', () => {
  it('parcial continua gap com status parcial; sem resposta marca sem-resposta', () => {
    const g = listarGaps({ q1: 'parcial' });
    expect(g.find((x) => x.id === 'q1').status).toBe('parcial');
    expect(g.find((x) => x.id === 'q2').status).toBe('sem-resposta');
  });
  it('ordenação: peso maior primeiro e, no empate, fase mais cedo', () => {
    const g = listarGaps({});
    for (let i = 1; i < g.length; i += 1) {
      const a = g[i - 1]; const b = g[i];
      expect(a.peso > b.peso || (a.peso === b.peso && a.fase <= b.fase)).toBe(true);
    }
  });
  it('plano distribui gaps por fase e a fase final sempre tem revisão', () => {
    const p = planoDeAcao(todas('sim'), '2026-12-13');
    expect(p.fases[0].itens).toHaveLength(0);
    expect(p.fases[3].itens).toHaveLength(1);
    expect(p.fases[3].itens[0].id).toBe('final');
    const vazio = planoDeAcao({}, '2026-12-13');
    const total = vazio.fases.slice(0, 3).reduce((s, f) => s + f.itens.length, 0);
    expect(total).toBe(PERGUNTAS.length);
  });
  it('dias restantes por fase e vencimento no dia do prazo', () => {
    const p = planoDeAcao({}, '2027-01-15');
    expect(p.fases[0].vencida).toBe(false); // no dia do prazo ainda não venceu
    expect(p.fases[0].diasRestantes).toBe(0);
    expect(planoDeAcao({}, '2027-01-16').fases[0].vencida).toBe(true);
    expect(planoDeAcao({}, '2027-03-18').diasAtePrazo).toBe(-1);
  });
  it('diasEntre: mesmo dia 0, invertido negativo, bissexto correto', () => {
    expect(diasEntre('2027-03-17', '2027-03-17')).toBe(0);
    expect(diasEntre('2027-03-17', '2027-03-16')).toBe(-1);
    expect(diasEntre('2028-02-28', '2028-03-01')).toBe(2); // 2028 é bissexto
    expect(diasEntre('2027-02-28', '2027-03-01')).toBe(1);
    expect(diasEntre(null, '2027-03-17')).toBeNull();
  });
});

describe('checklist e exportações', () => {
  it('tipo desconhecido cai em outro/médio e empresa vazia vira demo', () => {
    const c = gerarChecklist('   ', 'tipo-que-nao-existe', {});
    expect(c.empresa).toBe('Empresa demo');
    expect(c.tipo).toBe('Outro serviço digital');
    expect(c.riscoBase).toBe('medio');
  });
  it('markdown marca sim com [x] sem ação e pendente com ação', () => {
    const m = checklistMarkdown(gerarChecklist('Demo', 'jogos', { q1: 'sim', q2: 'nao' }));
    expect(m).toContain('- [x] (sim)');
    expect(m).toContain('- [ ] (nao)');
    expect(m).toContain('Ação:');
    expect(m.endsWith('\n')).toBe(true);
  });
  it('markdown escapa caracteres de formatação do nome da empresa', () => {
    const m = checklistMarkdown(gerarChecklist('# Título *negrito* `codigo`', 'outro', {}));
    expect(m.split('\n')[0]).not.toContain('# Título *');
    expect(m).toContain('\\#');
  });
  it('csv: uma linha por pergunta, status fiel e campos entre aspas', () => {
    const c = checklistCSV(gerarChecklist('Demo', 'jogos', { q1: 'sim' }));
    const linhas = c.trimEnd().split('\n');
    expect(linhas[0]).toBe('id,dimensao,status,pergunta,acao');
    expect(linhas).toHaveLength(1 + PERGUNTAS.length);
    expect(linhas[1]).toContain("q1"); expect(linhas[1].startsWith(String.fromCharCode(34))).toBe(true);
    expect(linhas[2]).toContain('sem-resposta');
  });
  it('exportarJSON corta em 20 empresas e normaliza lixo', () => {
    const muitas = Array.from({ length: 25 }, (_, i) => ({ id: `e${i}`, nome: `E${i}`, tipo: 'jogos', respostas: {} }));
    expect(JSON.parse(exportarJSON(muitas)).empresas).toHaveLength(20);
    expect(JSON.parse(exportarJSON('lixo')).empresas).toEqual([]);
    expect(JSON.parse(exportarJSON()).empresas).toEqual([]);
    const [e] = JSON.parse(exportarJSON([{ id: '<x>', nome: '<b>Demo</b>', tipo: '???', respostas: { q1: 'sim', q2: 'talvez' } }])).empresas;
    expect(e.nome).not.toContain('<');
    expect(e.tipo).toBe('outro');
    expect(e.respostas).toEqual({ q1: 'sim' });
  });
});

describe('importação adversarial', () => {
  it('rejeita versão como string, empresas não-lista e item não-objeto', () => {
    expect(validarImportacao({ versao: '1', empresas: [{ nome: 'X' }] }).ok).toBe(false);
    expect(validarImportacao({ versao: 1, empresas: { nome: 'X' } }).ok).toBe(false);
    expect(validarImportacao({ versao: 1, empresas: ['texto'] }).ok).toBe(false);
    expect(validarImportacao({ versao: 1, empresas: [null] }).ok).toBe(false);
    expect(validarImportacao([]).ok).toBe(false);
    expect(validarImportacao('json').ok).toBe(false);
  });
  it('rejeita empresa sem nome aproveitável (só HTML/espaço)', () => {
    expect(validarImportacao({ versao: 1, empresas: [{ nome: '<<>>' }] }).ok).toBe(false);
    // HTML vira texto inofensivo (renderização é via textContent), sem < >
    const v = validarImportacao({ versao: 1, empresas: [{ nome: '<b>Demo</b>' }] });
    expect(v.ok).toBe(true);
    expect(v.empresas[0].nome).not.toContain('<');
    expect(validarImportacao({ versao: 1, empresas: [{ nome: '   ' }] }).ok).toBe(false);
    expect(validarImportacao({ versao: 1, empresas: [{ nome: 42 }] }).ok).toBe(false);
  });
  it('aceita exatamente 20 e regenera ids ausentes/duplicados em cadeia', () => {
    const v = validarImportacao({
      versao: 1,
      empresas: Array.from({ length: 20 }, () => ({ id: 'mesmo', nome: 'X', tipo: 'jogos', respostas: {} })),
    });
    expect(v.ok).toBe(true);
    expect(new Set(v.empresas.map((e) => e.id)).size).toBe(20);
    const semId = validarImportacao({ versao: 1, empresas: [{ nome: 'A' }, { nome: 'B' }] });
    expect(semId.ok).toBe(true);
    expect(new Set(semId.empresas.map((e) => e.id)).size).toBe(2);
  });
  it('campos extras são descartados e tipo inválido vira outro', () => {
    const v = validarImportacao({
      versao: 1,
      empresas: [{ id: 'a', nome: 'A', tipo: 'inventado', respostas: { q1: 'sim' }, admin: true, senha: 'x' }],
    });
    expect(v.ok).toBe(true);
    expect(Object.keys(v.empresas[0]).sort()).toEqual(['id', 'nome', 'respostas', 'tipo']);
    expect(v.empresas[0].tipo).toBe('outro');
  });
  it('textoSeguro remove controles e respeita o teto exato', () => {
    expect(textoSeguro('a\u0000b\u001fc\u007fd')).toBe('abcd');
    expect(textoSeguro('x'.repeat(100), 80)).toHaveLength(80);
    expect(textoSeguro(null)).toBe('');
    expect(textoSeguro(undefined)).toBe('');
    expect(textoSeguro('  ok  ')).toBe('ok');
  });
});
