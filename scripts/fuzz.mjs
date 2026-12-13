// Fuzzing (A46): respostas/importação hostis nunca quebram nem furam invariantes.
import { calcularScore, listarGaps, planoDeAcao, gerarChecklist, checklistMarkdown, checklistCSV, validarImportacao, exportarJSON, normalizarRespostas } from '../src/lib/diagnostic.js';
let seed=20261213; const rand=()=>{seed=(seed*1103515245+12345)%2147483648;return seed/2147483648;};
const ALF='abc019 .-/()@<>"\'\u0000áéç'; const lixo=(m=80)=>Array.from({length:Math.floor(rand()*m)},()=>ALF[Math.floor(rand()*ALF.length)]).join('');
const valor=()=>{const r=rand();return r<.5?lixo():r<.65?Math.floor(rand()*1e9):r<.75?null:r<.85?{q1:lixo(8)}:[lixo(8)];};
let falhas=0;
for(let i=0;i<2000;i++){
  try{
    const resp={}; for(let j=0;j<10;j++) resp[lixo(6)]=valor();
    resp['q'+(1+Math.floor(rand()*18))]=['sim','parcial','nao','na',lixo(5)][Math.floor(rand()*5)];
    const s=calcularScore(resp);
    if(!(s.score>=0&&s.score<=100&&s.cobertura>=0&&s.cobertura<=100)) throw new Error('score fora da faixa');
    listarGaps(resp); planoDeAcao(resp,lixo(12));
    const c=gerarChecklist(lixo(200),lixo(20),resp); checklistMarkdown(c); checklistCSV(c);
    validarImportacao(valor()); exportarJSON(valor()); normalizarRespostas(valor());
  }catch(e){ falhas++; console.error('FUZZ FALHOU:',e.message); }
}
if(falhas){console.error(`FUZZ: ${falhas} falha(s)`);process.exit(1);}
console.log('FUZZ OK: 2000 iterações sem crash nem invariante quebrada.');
