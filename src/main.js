import { ehCifrado, lerCifrado, removerCifrado, salvarCifrado } from './lib/cofre.js';
import { TIPOS_SERVICO, PERGUNTAS, DIMENSOES, EMPRESAS_DEMO, calcularScore, nivelProntidao, listarGaps, planoDeAcao, gerarChecklist, checklistMarkdown, checklistCSV, exportarJSON, validarImportacao, textoSeguro, riscoDoServico } from './lib/diagnostic.js';

const CHAVE='idade-pronta-v1';
// ESP-13: estado persistido só cifrado (AES-GCM, src/lib/cofre.js).
// Legado em claro carrega e migra na primeira gravação; envelope
// cifrado decifra de forma assíncrona sem ser sobrescrito antes.
const COFRE_DB='cofre-idade-pronta';
let persistenciaPronta=true;
function brutoSalvo(){ try{ return localStorage.getItem(CHAVE); }catch{ return null; } }
function empresasDeTexto(texto){
  try{ const v=validarImportacao(JSON.parse(texto)); if(v.ok&&v.empresas.length) return v.empresas; }catch{ /* dado local corrompido: volta ao demo */ }
  return null;
}
function carregarClaro(){
  const bruto=brutoSalvo();
  if(bruto&&ehCifrado(bruto)){ persistenciaPronta=false; return null; }
  return bruto?empresasDeTexto(bruto):null;
}
let empresas=carregarClaro()??structuredClone(EMPRESAS_DEMO);
let atualId=empresas[0]?.id;
let filaSalvar=Promise.resolve();
function salvar(){
  if(!persistenciaPronta) return;
  const texto=exportarJSON(empresas);
  filaSalvar=filaSalvar.then(async()=>{
    if(!await salvarCifrado(localStorage,CHAVE,texto,COFRE_DB)) toast('Não consegui salvar cifrado neste aparelho (armazenamento cheio/indisponível). Exporte o JSON.');
  });
}
function apagarDados(){
  if(!confirm('Apagar os dados deste aparelho? O texto cifrado e a chave serão removidos.')) return;
  persistenciaPronta=false;
  filaSalvar=filaSalvar.then(async()=>{
    await removerCifrado(localStorage,CHAVE,COFRE_DB);
    empresas=structuredClone(EMPRESAS_DEMO);
    atualId=empresas[0]?.id;
    persistenciaPronta=true;
    render();
    toast('Dados deste aparelho apagados.');
  });
}
function atual(){ return empresas.find(e=>e.id===atualId)??empresas[0]; }
const app=document.getElementById('app');
function el(tag,classe,texto){ const n=document.createElement(tag); if(classe)n.className=classe; if(texto!==undefined)n.textContent=texto; return n; }
function toast(msg){ const t=document.getElementById('toast'); t.textContent=msg; t.classList.add('visivel'); setTimeout(()=>t.classList.remove('visivel'),2600); }
function baixar(nome,conteudo,tipo){ const a=document.createElement('a'); a.href=URL.createObjectURL(new Blob([conteudo],{type:tipo})); a.download=nome; a.click(); setTimeout(()=>URL.revokeObjectURL(a.href),2000); }

function cabecalhoEmpresa(){
  const wrap=el('section','cartao');
  wrap.append(el('h2',null,'Empresa (demo local, multi-empresa)'));
  wrap.append(el('p',null,'Contas são só demonstração local neste aparelho, nenhum dado real de criança é pedido, coletado ou enviado. Nunca.'));
  const lab=el('label',null,'Empresa ativa'); lab.htmlFor='empresa'; wrap.append(lab);
  const sel=el('select'); sel.id='empresa';
  for(const e of empresas){ const o=el('option',null,e.nome); o.value=e.id; if(e.id===atualId)o.selected=true; sel.append(o); }
  sel.addEventListener('change',()=>{ atualId=sel.value; render(); });
  wrap.append(sel);
  const lab2=el('label',null,'Tipo de serviço'); lab2.htmlFor='tipo'; wrap.append(lab2);
  const sel2=el('select'); sel2.id='tipo';
  for(const t of TIPOS_SERVICO){ const o=el('option',null,`${t.nome}, risco-base ${t.riscoBase}`); o.value=t.id; if(t.id===atual().tipo)o.selected=true; sel2.append(o); }
  sel2.addEventListener('change',()=>{ atual().tipo=sel2.value; salvar(); render(); });
  wrap.append(sel2);
  const lab3=el('label',null,'Nova empresa demo (nome fictício)'); lab3.htmlFor='nova'; wrap.append(lab3);
  const inp=el('input'); inp.type='text'; inp.id='nova'; inp.maxLength=80; inp.placeholder='Ex.: Plataforma Demo Ltda'; wrap.append(inp);
  const btn=el('button','primario','Adicionar empresa demo');
  btn.addEventListener('click',()=>{ const nome=textoSeguro(inp.value,80); if(!nome){toast('Informe um nome fictício.');return;} if(empresas.length>=20){toast('Limite de 20 empresas demo.');return;} const id='emp-'+Date.now().toString(36); empresas.push({id,nome,tipo:'outro',respostas:{}}); atualId=id; salvar(); render(); toast('Empresa demo adicionada.'); });
  wrap.append(el('p')); wrap.lastChild.append(btn);
  return wrap;
}
function resumo(){
  const e=atual(); const s=calcularScore(e.respostas); const nivel=nivelProntidao(s.score,s.cobertura); const plano=planoDeAcao(e.respostas);
  const grade=el('div','grade');
  const c1=el('div','cartao'); c1.append(el('h3',null,'Score de prontidão'),el('div','numero',`${s.score}/100`));
  const barra=el('div','barra'); barra.setAttribute('role','progressbar'); barra.setAttribute('aria-label','Score de prontidão'); barra.setAttribute('aria-valuetext',s.score+' de 100'); barra.setAttribute('aria-valuenow',String(s.score)); barra.setAttribute('aria-valuemin','0'); barra.setAttribute('aria-valuemax','100'); const fill=el('i'); fill.style.width=s.score+'%'; barra.append(fill); c1.append(barra,el('p',null,`${nivel.rotulo}, ${nivel.descricao}`));
  const c2=el('div','cartao'); c2.append(el('h3',null,'Cobertura do diagnóstico'),el('div','numero',`${s.cobertura}%`),el('p',null,`${s.respondidas} de ${s.total} perguntas respondidas. Risco-base do serviço: ${riscoDoServico(e.tipo)}.`));
  const c3=el('div','cartao'); c3.append(el('h3',null,'Prazo final'),el('div','numero',plano.diasAtePrazo>=0?`${plano.diasAtePrazo} dias`:'vencido'),el('p',null,'Adaptação até 17/03/2027; fiscalização específica da aferição a partir de 18/03/2027 (Guia ANPD, 09/12/2026).'));
  grade.append(c1,c2,c3);
  const dims=el('div','cartao'); dims.append(el('h3',null,'Score por dimensão'));
  const tab=el('table'); tab.tabIndex=0; tab.setAttribute('role','region'); tab.setAttribute('aria-label','Score por dimensão, rolável horizontalmente'); const thead=el('tr'); for(const h of ['Dimensão','Score']) thead.append(el('th',null,h)); tab.append(thead);
  for(const d of DIMENSOES){ const tr=el('tr'); tr.append(el('td',null,d.nome),el('td',null,s.porDimensao[d.id].score===null?'sem respostas':s.porDimensao[d.id].score+'/100')); tab.append(tr); }
  dims.append(tab);
  const frag=document.createDocumentFragment(); frag.append(grade,dims); return frag;
}
function questionario(){
  const e=atual(); const sec=el('section'); sec.append(el('h2',null,'Questionário de prontidão'));
  sec.append(el('p',null,'Responda sobre a governança da empresa, nunca sobre uma criança real. “Não se aplica” sai do cálculo.'));
  const nomes={sim:'Sim',parcial:'Parcial',nao:'Não',na:'Não se aplica'};
  for(const p of PERGUNTAS){
    const box=el('div','pergunta');
    box.append(el('div','dim',DIMENSOES.find(d=>d.id===p.dim)?.nome??p.dim));
    box.append(el('p',null,p.texto));
    const ops=el('div','opcoes');
    for(const v of ['sim','parcial','nao','na']){
      const b=el('button',null,nomes[v]); b.type='button'; b.setAttribute('aria-pressed',String(e.respostas[p.id]===v));
      b.dataset.pergunta=p.id; b.dataset.valor=v;
      b.addEventListener('click',()=>{ e.respostas[p.id]=v; salvar(); render(); /** @type {HTMLElement|null} */ (document.querySelector(`button[data-pergunta="${p.id}"][data-valor="${v}"]`))?.focus(); });
      ops.append(b);
    }
    box.append(ops); sec.append(box);
  }
  return sec;
}
function gapsEExportar(){
  const e=atual(); const gaps=listarGaps(e.respostas);
  const sec=el('section','cartao'); sec.append(el('h2',null,`Gaps (${gaps.length})`));
  if(!gaps.length) sec.append(el('p',null,'Nenhum gap: todas as perguntas aplicáveis estão “sim”. Mantenha as evidências.'));
  const ul=el('ul');
  for(const g of gaps.slice(0,12)){ const li=el('li',null,`${g.acao} (status: ${g.status})`); ul.append(li); }
  sec.append(ul);
  const c=gerarChecklist(e.nome,e.tipo,e.respostas);
  const botoes=el('div','opcoes');
  const b1=el('button','primario','Exportar checklist (Markdown)'); b1.addEventListener('click',()=>baixar('checklist-idade-pronta.md',checklistMarkdown(c),'text/markdown'));
  const b2=el('button',null,'Exportar checklist (CSV)'); b2.addEventListener('click',()=>baixar('checklist-idade-pronta.csv',checklistCSV(c),'text/csv'));
  const b3=el('button',null,'Exportar empresas (JSON)'); b3.addEventListener('click',()=>baixar('idade-pronta.json',exportarJSON(empresas),'application/json'));
  const b5=el('button',null,'Apagar dados deste aparelho'); b5.addEventListener('click',apagarDados);
  botoes.append(b1,b2,b3,b5); sec.append(botoes);
  const lab=el('label',null,'Importar JSON exportado'); lab.htmlFor='importar'; sec.append(lab);
  const ta=el('textarea'); ta.id='importar'; ta.maxLength=200000; ta.placeholder='Cole aqui o JSON exportado…'; sec.append(ta);
  const b4=el('button',null,'Importar');
  b4.addEventListener('click',()=>{ if(ta.value.length>200000){toast('Arquivo muito grande (máx. 200 mil caracteres).');return;} let obj; try{ obj=JSON.parse(ta.value); }catch{ toast('JSON inválido.'); return; } const v=validarImportacao(obj); if(!v.ok){toast(v.erro);return;} if(!confirm('Importar substitui as empresas atuais deste aparelho. Continuar?'))return; empresas=v.empresas; atualId=empresas[0]?.id; salvar(); render(); toast('Importação concluída.'); });
  sec.append(el('p')); sec.lastChild.append(b4);
  return sec;
}
function paginaDiagnostico(){
  const hero=el('section','hero');
  hero.append(el('h1',null,'Sua empresa está pronta para aferir idade sem expor criança nenhuma?'));
  hero.append(el('p',null,'O Guia Orientativo da ANPD sobre Mecanismos de Aferição de Idade (09/12/2026) detalha quando e como aferir a idade no ECA Digital: abordagem baseada em risco, verificação/estimativa/inferência, seis requisitos gerais e adaptação até 17/03/2027. Este diagnóstico transforma isso em score, gaps e plano de ação.'));
  const aviso=el('div','aviso','Aviso: diagnóstico orientativo de prontidão, não é parecer jurídico nem substitui análise do caso concreto por profissional habilitado. Nunca informe dado real de criança aqui.');
  app.replaceChildren(hero,aviso,cabecalhoEmpresa(),resumo(),questionario(),gapsEExportar());
}
function paginaPlano(){
  const e=atual(); const plano=planoDeAcao(e.respostas);
  const sec=el('section'); sec.append(el('h1',null,'Plano de ação até 17/03/2027'));
  sec.append(el('p',null,plano.diasAtePrazo>=0?`Empresa: ${e.nome}. Faltam ${plano.diasAtePrazo} dias para o prazo final; a fiscalização específica começa em 18/03/2027.`:`Empresa: ${e.nome}. O prazo final venceu há ${-plano.diasAtePrazo} dias; a fiscalização específica começou em 18/03/2027.`));
  for(const f of plano.fases){
    const box=el('div','fase');
    box.append(el('h3',null,`Fase ${f.fase}, ${f.nome}`));
    const p=el('p'); const sp=el('span',f.vencida?'prazo vencida':'prazo',`Prazo: ${f.prazo.split('-').reverse().join('/')}${f.vencida?' (vencida)':` (${f.diasRestantes} dias)`}`); p.append(sp); box.append(p);
    if(!f.itens.length) box.append(el('p',null,'Nenhum item pendente nesta fase.'));
    const ul=el('ul'); for(const i of f.itens) ul.append(el('li',null,i.acao)); box.append(ul);
    sec.append(box);
  }
  app.replaceChildren(sec);
}
function paginaFontes(){
  const sec=el('section','cartao'); sec.append(el('h1',null,'Fontes e limites honestos'));
  const itens=[
    'ANPD, “ANPD publica Guia sobre Mecanismos de Aferição de Idade e estende prazo para plataformas se adaptarem”, gov.br, publicado em 09/12/2026, adaptação até 17/03/2027, fiscalização específica a partir de 18/03/2027, seis requisitos gerais (proporcionalidade; acurácia, robustez e confiabilidade; privacidade; inclusão e não discriminação; transparência e auditabilidade; interoperabilidade).',
    'Lei nº 15.211/2025 (ECA Digital), em vigor desde 17/03/2026, e Decreto nº 12.880/2026 (regulamentador), citados conforme as fontes de 09 a 10/12/2026; confira sempre o texto oficial vigente.',
    'Análises de 09 a 10/12/2026 (Mattos Filho, Pinheiro Neto, Felsberg) usadas só como apoio de leitura: risco baixo/médio/alto, autodeclaração não confiável, cadeia do art. 15 (lojas de apps/SO aferem primeiro e fornecem sinais).',
    'A verificar: detalhes finos do Guia (tabelas, requisitos por tecnologia) devem ser conferidos no documento oficial da ANPD antes de qualquer decisão, este app não reproduz o Guia inteiro.',
    'Limites: score é heurística de prontidão, não certificação; contas são demo local; nenhum dado de criança é coletado; nada é enviado a servidor.',
  ];
  const ul=el('ul'); for(const i of itens) ul.append(el('li',null,i)); sec.append(ul);
  app.replaceChildren(sec);
}
function render(){
  const rota=location.hash||'#/';
  // ESP-16 (WCAG 2.4.2): cada vista tem titulo proprio e descritivo,
  // para a aba e o leitor de tela dizerem onde a pessoa esta.
  if(rota.startsWith('#/plano')){ document.title='Plano de ação de aferição de idade: Idade Pronta'; paginaPlano(); }
  else if(rota.startsWith('#/fontes')){ document.title='Fontes e limites do Guia da ANPD: Idade Pronta'; paginaFontes(); }
  else { document.title='Diagnóstico de prontidão ECA Digital: Idade Pronta'; paginaDiagnostico(); }
}
window.addEventListener('hashchange',render);
if(brutoSalvo()&&!ehCifrado(brutoSalvo())) salvar();
if(!persistenciaPronta){
  lerCifrado(localStorage,CHAVE,COFRE_DB).then((texto)=>{
    const carregadas=texto?empresasDeTexto(texto):null;
    if(carregadas){ empresas=carregadas; atualId=empresas[0]?.id; }
    persistenciaPronta=true;
    render();
  });
}
render();
if('serviceWorker' in navigator){ navigator.serviceWorker.register('./sw.js').catch(()=>{ /* ESP-17: sem service worker o diagnóstico segue online; nada é prometido offline. */ }); }
