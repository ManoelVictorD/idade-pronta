// Idade Pronta — núcleo puro do diagnóstico de prontidão ECA Digital /
// Guia ANPD de aferição de idade (09/12/2026). Sem rede, sem coleta de
// dado de criança: só respostas de governança da empresa (sim/parcial/não).
export const PRAZO_FINAL = '2027-03-17';
export const FISCALIZACAO = '2027-03-18';
export const TIPOS_SERVICO = [
  { id:'rede-social', nome:'Rede social / comunidade', riscoBase:'alto', descricao:'Interação entre usuários, conteúdo gerado por usuários.' },
  { id:'jogos', nome:'Jogos online', riscoBase:'alto', descricao:'Chat, compras no jogo, contato com desconhecidos.' },
  { id:'streaming', nome:'Streaming / vídeo', riscoBase:'medio', descricao:'Catálogo com classificação indicativa variada.' },
  { id:'ecommerce', nome:'E-commerce / marketplace', riscoBase:'medio', descricao:'Produtos com restrição etária possível.' },
  { id:'educacao', nome:'Educação / cursos', riscoBase:'medio', descricao:'Público infantojuvenil provável.' },
  { id:'app-infantil', nome:'App voltado a crianças', riscoBase:'alto', descricao:'Público-alvo infantil declarado.' },
  { id:'loja-so', nome:'Loja de aplicativos / sistema operacional', riscoBase:'alto', descricao:'Aferição inicial e sinais de idade (cadeia, art. 15).' },
  { id:'conteudo-restrito', nome:'Conteúdo/produto proibido a menores de 18', riscoBase:'alto', descricao:'Exige verificação confiável de idade.' },
  { id:'outro', nome:'Outro serviço digital', riscoBase:'baixo', descricao:'Sem funcionalidade de risco aparente.' },
];
export const DIMENSOES = [
  { id:'risco', nome:'Classificação de risco', peso:3 },
  { id:'mecanismo', nome:'Mecanismo de aferição', peso:3 },
  { id:'privacidade', nome:'Privacidade e minimização', peso:2 },
  { id:'inclusao', nome:'Inclusão e não discriminação', peso:2 },
  { id:'transparencia', nome:'Transparência e auditabilidade', peso:2 },
  { id:'cadeia', nome:'Cadeia de responsabilidade', peso:2 },
  { id:'governanca', nome:'Governança e prazos', peso:2 },
];
export const PERGUNTAS = [
  { id:'q1', dim:'risco', peso:3, texto:'Vocês mapearam conteúdos, funcionalidades e riscos para crianças e adolescentes?', acao:'Mapear riscos por funcionalidade (abordagem baseada em risco do Guia).', fase:1 },
  { id:'q2', dim:'risco', peso:3, texto:'O nível de risco (baixo/médio/alto) está classificado e documentado?', acao:'Classificar e documentar o nível de risco de cada funcionalidade.', fase:1 },
  { id:'q3', dim:'risco', peso:2, texto:'Conteúdo proibido a menores de 18 está separado do apenas inadequado?', acao:'Separar proibido (verificação confiável) de inadequado (medida proporcional).', fase:1 },
  { id:'q4', dim:'mecanismo', peso:3, texto:'Há mecanismo de aferição além da autodeclaração de idade?', acao:'Substituir autodeclaração isolada — o Guia a considera não confiável.', fase:2 },
  { id:'q5', dim:'mecanismo', peso:3, texto:'O mecanismo é proporcional ao risco (verificação/estimativa/inferência em camadas)?', acao:'Escolher verificação, estimativa ou inferência conforme o risco; camadas quando necessário.', fase:2 },
  { id:'q6', dim:'mecanismo', peso:2, texto:'Acurácia, robustez e confiabilidade foram testadas (incl. tentativas de burla)?', acao:'Testar acurácia/robustez e resistência a burla; registrar resultados.', fase:3 },
  { id:'q7', dim:'privacidade', peso:3, texto:'A aferição coleta o mínimo de dados (faixa etária, não identidade completa)?', acao:'Minimizar: aferir faixa etária sem revelar quem a pessoa é.', fase:2 },
  { id:'q8', dim:'privacidade', peso:2, texto:'Há base legal, retenção curta e descarte dos dados de aferição definidos?', acao:'Definir base legal, retenção e descarte; atualizar RIPD/registros LGPD.', fase:2 },
  { id:'q9', dim:'privacidade', peso:2, texto:'Dados de aferição nunca são usados para publicidade/perfilamento?', acao:'Vedar uso secundário (publicidade/perfilamento) por política e por código.', fase:2 },
  { id:'q10', dim:'inclusao', peso:2, texto:'Há alternativa acessível para quem não tem documento ou falha na estimativa?', acao:'Oferecer rota alternativa inclusiva, sem excluir por falta de documento.', fase:3 },
  { id:'q11', dim:'inclusao', peso:2, texto:'Viés/discriminação do mecanismo foi avaliado (idade, raça, deficiência etc.)?', acao:'Avaliar viés e impacto discriminatório; corrigir disparidades.', fase:3 },
  { id:'q12', dim:'transparencia', peso:2, texto:'O usuário é informado sobre como a aferição funciona e suas consequências?', acao:'Publicar explicação clara do mecanismo, dados usados e consequências.', fase:3 },
  { id:'q13', dim:'transparencia', peso:2, texto:'Procedimentos e testes estão documentados e auditáveis?', acao:'Documentar procedimentos, testes e decisões para auditoria.', fase:3 },
  { id:'q14', dim:'cadeia', peso:2, texto:'Responsabilidades com lojas de apps/SO e fornecedores estão mapeadas (sinais de idade)?', acao:'Mapear cadeia (art. 15): quem afere primeiro, sinais via API segura.', fase:1 },
  { id:'q15', dim:'cadeia', peso:2, texto:'Fornecedores de aferição têm contrato, segurança e limites de uso definidos?', acao:'Contratar fornecedor com cláusulas de segurança, minimização e auditoria.', fase:2 },
  { id:'q16', dim:'governanca', peso:2, texto:'Há responsável nomeado (DPO/owner) e cronograma até 17/03/2027?', acao:'Nomear responsável e fechar cronograma com marcos até 17/03/2027.', fase:1 },
  { id:'q17', dim:'governanca', peso:2, texto:'Canal de suporte/revisão para aferição incorreta está previsto?', acao:'Criar canal de revisão humana para erro de aferição.', fase:3 },
  { id:'q18', dim:'governanca', peso:2, texto:'Interoperabilidade com sinais de idade de terceiros foi avaliada?', acao:'Avaliar interoperabilidade (um dos seis requisitos gerais do decreto).', fase:3 },
];
const VALOR = { sim:1, parcial:0.5, nao:0 };
export function tipoValido(id){ return TIPOS_SERVICO.some(t=>t.id===id); }
export function riscoDoServico(id){ const t=TIPOS_SERVICO.find(x=>x.id===id); return t?t.riscoBase:'medio'; }
export function normalizarRespostas(r){
  const out={};
  if(!r||typeof r!=='object'||Array.isArray(r)) return out;
  for(const p of PERGUNTAS){ const v=r[p.id]; if(v==='sim'||v==='parcial'||v==='nao'||v==='na') out[p.id]=v; }
  return out;
}
export function calcularScore(respostas){
  const r=normalizarRespostas(respostas);
  let obtido=0, maximo=0, respondidas=0;
  const porDim={};
  for(const d of DIMENSOES) porDim[d.id]={obtido:0,maximo:0,score:null};
  for(const p of PERGUNTAS){
    const v=r[p.id]; if(v===undefined||v==='na') continue;
    respondidas++; const w=p.peso; obtido+=VALOR[v]*w; maximo+=w;
    porDim[p.dim].obtido+=VALOR[v]*w; porDim[p.dim].maximo+=w;
  }
  for(const d of DIMENSOES){ const x=porDim[d.id]; x.score=x.maximo?Math.round(100*x.obtido/x.maximo):null; }
  const score=maximo?Math.round(100*obtido/maximo):0;
  return { score, respondidas, total:PERGUNTAS.length, cobertura:Math.round(100*respondidas/PERGUNTAS.length), porDimensao:porDim };
}
export function nivelProntidao(score,cobertura){
  // Entrada inválida/fora da faixa nunca vira "pronto" nem "crítico" por
  // acidente de comparação com NaN: é diagnóstico incompleto.
  if(!Number.isFinite(score)||!Number.isFinite(cobertura)||score<0||score>100||cobertura<0||cobertura>100)
    return {id:'incompleto',rotulo:'Diagnóstico incompleto',descricao:'Score ou cobertura inválidos — responda o questionário para um retrato confiável.'};
  if(cobertura<50) return {id:'incompleto',rotulo:'Diagnóstico incompleto',descricao:'Responda ao menos metade das perguntas para um retrato confiável.'};
  if(score>=85&&cobertura>=80) return {id:'pronto',rotulo:'Pronto para a fiscalização',descricao:'Manter evidências, testes e revisão contínua até 17/03/2027.'};
  if(score>=85) return {id:'avancado',rotulo:'Avançado, com gaps',descricao:'Score alto, mas cobertura abaixo de 80%: responda o restante (inclusive os "não se aplica") antes de se declarar pronto.'};
  if(score>=60) return {id:'avancado',rotulo:'Avançado, com gaps',descricao:'Feche os gaps restantes antes de 17/03/2027.'};
  if(score>=35) return {id:'em-andamento',rotulo:'Em andamento',descricao:'Há base, mas itens críticos ainda faltam.'};
  return {id:'critico',rotulo:'Crítico — começar já',descricao:'Sem os fundamentos, o risco na fiscalização a partir de 18/03/2027 é alto.'};
}
export function listarGaps(respostas){
  const r=normalizarRespostas(respostas);
  return PERGUNTAS.filter(p=>r[p.id]!=='sim'&&r[p.id]!=='na')
    .map(p=>({id:p.id,dimensao:p.dim,peso:p.peso,status:r[p.id]??'sem-resposta',pergunta:p.texto,acao:p.acao,fase:p.fase}))
    .sort((a,b)=>b.peso-a.peso||a.fase-b.fase||a.id.localeCompare(b.id));
}
// Fases com prazos ancorados no prazo final 17/03/2027.
export const FASES=[
  {fase:1,nome:'Fundamentos: risco, cadeia e governança',prazo:'2027-01-15'},
  {fase:2,nome:'Mecanismo e privacidade',prazo:'2027-02-19'},
  {fase:3,nome:'Testes, inclusão, transparência e evidências',prazo:'2027-03-10'},
  {fase:4,nome:'Revisão final e prontidão para fiscalização',prazo:PRAZO_FINAL},
];
export function planoDeAcao(respostas, hojeISO){
  const gaps=listarGaps(respostas);
  const hoje=dataValidaISO(hojeISO)?hojeISO:new Date().toISOString().slice(0,10);
  const fases=FASES.map(f=>({...f,itens:gaps.filter(g=>g.fase===f.fase),vencida:hoje>f.prazo,diasRestantes:diasEntre(hoje,f.prazo)}));
  fases[3].itens=/** @type {any[]} */ ([{id:'final',acao:'Revisão final com evidências organizadas; fiscalização específica começa em 18/03/2027.',status:'planejado'}]);
  return { prazoFinal:PRAZO_FINAL, fiscalizacao:FISCALIZACAO, diasAtePrazo:diasEntre(hoje,PRAZO_FINAL), fases };
}
// Data ISO de calendário real: 2027-02-30 NÃO vira 02/03 em silêncio.
export function dataValidaISO(iso){
  if(typeof iso!=='string'||!/^\d{4}-\d{2}-\d{2}$/.test(iso)) return false;
  const t=Date.parse(iso+'T00:00:00Z');
  return !Number.isNaN(t)&&new Date(t).toISOString().slice(0,10)===iso;
}
export function diasEntre(a,b){
  if(!dataValidaISO(a)||!dataValidaISO(b)) return null;
  const pa=Date.parse(a+'T00:00:00Z'), pb=Date.parse(b+'T00:00:00Z');
  return Math.round((pb-pa)/86400000);
}
export function gerarChecklist(empresa,tipoId,respostas){
  const r=normalizarRespostas(respostas); const s=calcularScore(r); const nivel=nivelProntidao(s.score,s.cobertura);
  const tipo=TIPOS_SERVICO.find(t=>t.id===tipoId);
  return { empresa:textoSeguro(empresa,80)||'Empresa demo', tipo:tipo?tipo.nome:'Outro serviço digital', riscoBase:riscoDoServico(tipoId),
    score:s.score, cobertura:s.cobertura, nivel:nivel.rotulo, prazoFinal:PRAZO_FINAL,
    itens:PERGUNTAS.map(p=>({id:p.id,pergunta:p.texto,status:r[p.id]??'sem-resposta',acao:p.acao,dimensao:p.dim})) };
}
export function checklistMarkdown(c){
  const escMd=(v)=>String(v??'').replace(/([\\`*_[\]()#+\-|>])/g,'\\$1');
  const linhas=[`# Checklist de prontidão — ${escMd(c.empresa)}`,'',`- Serviço: ${escMd(c.tipo)} (risco-base: ${escMd(c.riscoBase)})`,`- Score: ${c.score}/100 · Cobertura: ${c.cobertura}% · Nível: ${escMd(c.nivel)}`,`- Prazo de adaptação: ${c.prazoFinal} · Fiscalização específica a partir de ${FISCALIZACAO}`,'','> Diagnóstico orientativo — não é parecer jurídico. Fonte: Guia ANPD de aferição de idade (09/12/2026).',''];
  for(const i of c.itens) linhas.push(`- [${i.status==='sim'?'x':' '}] (${i.status}) ${i.pergunta}`+(i.status==='sim'?'':`\n  - Ação: ${i.acao}`));
  return linhas.join('\n')+'\n';
}
export function checklistCSV(c){
  // Aspas + anti formula-injection (= + - @ no início ganha apóstrofo).
  const esc=v=>{const t=String(v??'');return '"'+(/^[=+\-@\t\r]/.test(t)?"'"+t:t).replaceAll('"','""')+'"';};
  return ['id,dimensao,status,pergunta,acao',...c.itens.map(i=>[esc(i.id),esc(i.dimensao),esc(i.status),esc(i.pergunta),esc(i.acao)].join(','))].join('\n')+'\n';
}
export function textoSeguro(v,max=200){
  if(typeof v!=='string') return '';
  // Controles, bidi/zero-width (disfarce visual) e HTML fora; corte por
  // code point para nunca partir um par substituto (emoji) ao meio.
  const limpo=v.replace(/[\u0000-\u001f\u007f<>\u200b-\u200f\u202a-\u202e\u2066-\u2069\ufeff]/g,'').trim();
  return [...limpo].slice(0,max).join('');
}
export function validarImportacao(obj){
  if(!obj||typeof obj!=='object'||Array.isArray(obj)) return {ok:false,erro:'Arquivo inválido: esperado um objeto JSON.'};
  if(obj.versao!==1) return {ok:false,erro:'Versão de exportação não suportada.'};
  if(!Array.isArray(obj.empresas)||obj.empresas.length===0||obj.empresas.length>20) return {ok:false,erro:'Lista de empresas inválida (1 a 20).'};
  const empresas=[];
  for(const e of obj.empresas){
    if(!e||typeof e!=='object') return {ok:false,erro:'Empresa inválida na importação.'};
    const nome=textoSeguro(e.nome,80); if(!nome) return {ok:false,erro:'Empresa sem nome.'};
    let id=textoSeguro(e.id,40)||('emp-'+empresas.length);
    const baseId=id; let sufixo=1; while(empresas.some(x=>x.id===id)) id=baseId+'-'+(++sufixo);
    empresas.push({id,nome,tipo:tipoValido(e.tipo)?e.tipo:'outro',respostas:normalizarRespostas(e.respostas)});
  }
  return {ok:true,empresas};
}
export function exportarJSON(empresas){
  return JSON.stringify({versao:1,exportadoEm:new Date().toISOString(),empresas:(Array.isArray(empresas)?empresas:[]).slice(0,20).map(e=>({id:textoSeguro(e.id,40),nome:textoSeguro(e.nome,80),tipo:tipoValido(e.tipo)?e.tipo:'outro',respostas:normalizarRespostas(e.respostas)}))},null,2);
}
export const EMPRESAS_DEMO=[
  {id:'demo-social',nome:'Conecta Demo (rede social)',tipo:'rede-social',respostas:{q1:'parcial',q2:'nao',q3:'parcial',q4:'nao',q5:'nao',q7:'parcial',q14:'parcial',q16:'parcial'}},
  {id:'demo-loja',nome:'Vitrine Demo (e-commerce)',tipo:'ecommerce',respostas:{q1:'sim',q2:'sim',q3:'sim',q4:'parcial',q5:'parcial',q7:'sim',q8:'parcial',q9:'sim',q12:'parcial',q16:'sim'}},
  {id:'demo-cursos',nome:'Aprende Demo (educação)',tipo:'educacao',respostas:{}},
];
