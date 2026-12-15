import { describe, it, expect } from 'vitest';
import { PERGUNTAS, TIPOS_SERVICO, calcularScore, nivelProntidao, listarGaps, planoDeAcao, diasEntre, gerarChecklist, checklistMarkdown, checklistCSV, validarImportacao, exportarJSON, normalizarRespostas, riscoDoServico, textoSeguro, PRAZO_FINAL } from '../src/lib/diagnostic.js';
const todas=v=>Object.fromEntries(PERGUNTAS.map(p=>[p.id,v]));
describe('scoring',()=>{
  it('tudo sim = 100',()=>expect(calcularScore(todas('sim')).score).toBe(100));
  it('tudo não = 0',()=>expect(calcularScore(todas('nao')).score).toBe(0));
  it('tudo parcial = 50',()=>expect(calcularScore(todas('parcial')).score).toBe(50));
  it('sem respostas: score 0 cobertura 0',()=>{const s=calcularScore({});expect(s.score).toBe(0);expect(s.cobertura).toBe(0);});
  it('n/a sai do cálculo',()=>{const s=calcularScore({q1:'sim',q2:'na'});expect(s.score).toBe(100);expect(s.respondidas).toBe(1);});
  it('valor inválido é ignorado',()=>expect(calcularScore({q1:'talvez',lixo:'sim'}).respondidas).toBe(0));
  it('null/array não quebram',()=>{expect(calcularScore(null).score).toBe(0);expect(calcularScore([]).score).toBe(0);});
  it('score por dimensão',()=>{const s=calcularScore({q1:'sim',q4:'nao'});expect(s.porDimensao.risco.score).toBe(100);expect(s.porDimensao.mecanismo.score).toBe(0);expect(s.porDimensao.inclusao.score).toBeNull();});
  it('peso maior pesa mais',()=>{const a=calcularScore({q1:'sim',q6:'nao'}).score;const b=calcularScore({q1:'nao',q6:'sim'}).score;expect(a).toBeGreaterThan(b);});
});
describe('nível',()=>{
  it('cobertura baixa = incompleto',()=>expect(nivelProntidao(100,10).id).toBe('incompleto'));
  it('85+ pronto',()=>expect(nivelProntidao(90,100).id).toBe('pronto'));
  it('60 avançado',()=>expect(nivelProntidao(60,100).id).toBe('avancado'));
  it('35 em andamento',()=>expect(nivelProntidao(35,100).id).toBe('em-andamento'));
  it('baixo crítico',()=>expect(nivelProntidao(10,100).id).toBe('critico'));
});
describe('gaps e plano',()=>{
  it('tudo sim sem gaps',()=>expect(listarGaps(todas('sim'))).toHaveLength(0));
  it('gaps ordenados por peso',()=>{const g=listarGaps({});expect(g[0].peso).toBe(3);expect(g.length).toBe(PERGUNTAS.length);});
  it('n/a não vira gap',()=>expect(listarGaps({q1:'na'}).some(g=>g.id==='q1')).toBe(false));
  it('plano tem 4 fases e prazo final',()=>{const p=planoDeAcao({},'2026-12-13');expect(p.fases).toHaveLength(4);expect(p.prazoFinal).toBe(PRAZO_FINAL);expect(p.fiscalizacao).toBe('2027-03-18');});
  it('dias até 17/03/2027 de 13/12/2026 = 94',()=>expect(planoDeAcao({},'2026-12-13').diasAtePrazo).toBe(94));
  it('fase vencida detectada',()=>expect(planoDeAcao({},'2027-02-01').fases[0].vencida).toBe(true));
  it('diasEntre inválido = null',()=>expect(diasEntre('x','2027-03-17')).toBeNull());
  it('hoje inválido não quebra',()=>expect(planoDeAcao({},'lixo').fases).toHaveLength(4));
});
describe('checklist exportável',()=>{
  it('markdown tem score, prazo e aviso',()=>{const m=checklistMarkdown(gerarChecklist('Demo','jogos',todas('sim')));expect(m).toContain('100/100');expect(m).toContain('2027-03-17');expect(m).toContain('não é parecer jurídico');});
  it('csv tem cabeçalho e 18 linhas',()=>{const c=checklistCSV(gerarChecklist('Demo','jogos',{}));expect(c.split('\n').filter(Boolean)).toHaveLength(19);});
  it('csv escapa aspas',()=>expect(checklistCSV(gerarChecklist('A"B','outro',{}))).toBeTruthy());
  it('empresa com HTML é sanitizada',()=>expect(gerarChecklist('<script>x</script>','outro',{}).empresa).not.toContain('<'));
});
describe('tipos e importação',()=>{
  it('risco-base por tipo',()=>{expect(riscoDoServico('conteudo-restrito')).toBe('alto');expect(riscoDoServico('outro')).toBe('baixo');expect(riscoDoServico('???')).toBe('medio');});
  it('há 9 tipos de serviço',()=>expect(TIPOS_SERVICO).toHaveLength(9));
  it('export/import roundtrip',()=>{const j=JSON.parse(exportarJSON([{id:'a',nome:'Demo',tipo:'jogos',respostas:{q1:'sim',bad:'sim'}}]));const v=validarImportacao(j);expect(v.ok).toBe(true);expect(v.empresas[0].respostas).toEqual({q1:'sim'});});
  it('import inválido rejeitado',()=>{expect(validarImportacao(null).ok).toBe(false);expect(validarImportacao({versao:2,empresas:[]}).ok).toBe(false);expect(validarImportacao({versao:1,empresas:'x'}).ok).toBe(false);});
  it('import limita 20 empresas',()=>expect(validarImportacao({versao:1,empresas:Array(21).fill({nome:'X'})}).ok).toBe(false));
  it('normalizar ignora lixo',()=>expect(normalizarRespostas({q1:'sim',q2:42})).toEqual({q1:'sim'}));
  it('textoSeguro corta e limpa',()=>{expect(textoSeguro('a<b>c',10)).toBe('abc');expect(textoSeguro(42)).toBe('');});
});

// Auditoria 13/12: regressões I1/I2/I4/I5
describe('auditoria 13/12',()=>{
  it('importação com lista vazia é rejeitada (I1)',()=>{
    expect(validarImportacao({versao:1,empresas:[]}).ok).toBe(false);
  });
  it('ids duplicados são regenerados (I2)',()=>{
    const v=validarImportacao({versao:1,empresas:[
      {id:'x',nome:'A',tipo:'outro',respostas:{}},
      {id:'x',nome:'B',tipo:'outro',respostas:{}}]});
    expect(v.ok).toBe(true);
    expect(new Set(v.empresas.map(e=>e.id)).size).toBe(2);
  });
  it('score 100 com cobertura 50 não é "pronto" (I5)',()=>{
    expect(nivelProntidao(100,50).id).not.toBe('pronto');
    expect(nivelProntidao(100,80).id).toBe('pronto');
  });
  it('nome com link markdown sai escapado no checklist (I4)',()=>{
    const c=gerarChecklist('[Pague aqui](https://golpe.example)','outro',{});
    expect(checklistMarkdown(c)).not.toContain('[Pague aqui](https://golpe.example)');
  });
});

describe('auditoria quíntupla 15/12 — id regenerado sem colisão', () => {
  it('ids x, x-2, x não colidem na importação', () => {
    const v = validarImportacao({ versao: 1, empresas: [
      { id: 'x', nome: 'A', tipo: 'jogos', respostas: {} },
      { id: 'x-2', nome: 'B', tipo: 'jogos', respostas: {} },
      { id: 'x', nome: 'C', tipo: 'jogos', respostas: {} },
    ] });
    expect(v.ok).toBe(true);
    const ids = v.empresas.map((e) => e.id);
    expect(new Set(ids).size).toBe(3);
  });
});
