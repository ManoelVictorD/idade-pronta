# SLO e recuperação — Idade Pronta

- **Objetivo:** demonstração/serviço disponível e íntegro; orçamento
  de erro mensal de 1% das verificações de uptime (quando há uptime).
- **Detecção:** workflow de uptime/console do CI; falha abre alerta e
  só fecha com recuperação verificada, nunca por silêncio.
- **Recuperação:** rollback pela release anterior (docs/ROLLBACK.md);
  dado local do usuário não é tocado pela recuperação.
- **Revisão:** SLO e orçamento revistos a cada rotação de especialistas.

## Encerramento gracioso (ESP-10, A187 em 28/12/2026)

Decisão fundamentada de ausência: este repo é aplicação estática local servida como arquivo, sem processo servidor próprio. Números
próprios conferidos nesta passada: 0 processos servidor de longa duração,
0 conexões aceitas para drenar, 5 arquivos em src/ e
11 workflows. Sem processo residente não há SIGTERM para
tratar nem conexão em andamento para concluir, por isso handler seria
código morto. Gatilho de revisão: ao nascer servidor, daemon, worker ou
transporte residente, o encerramento gracioso com parada de aceite,
drenagem e prazo declarado entra no mesmo commit que cria o processo,
com teste executável do sinal.

## Quando chamar uma pessoa (ESP-20, 2026-12-29)

Chamar uma pessoa só quando três condições aparecerem juntas: urgência
de verdade, uma ação que ela consiga executar agora e impacto visível
para quem usa o diagnóstico. Neste produto, isso acontece se o score
passar a afirmar prontidão com cobertura baixa perto do prazo de
adaptação de 17/03/2027, porque a empresa pode se declarar pronta sem
estar; se alguma tela sugerir coletar dado de criança para aferir
idade, contrariando a promessa de não coletar; ou se o plano de ação
sumir com gaps já respondidos. Fora disso, oscilação de captura visual
e aviso de dependência sem exploração conhecida ficam em registro, sem
acordar ninguém: alerta que não pede decisão vira ruído e esconde o
chamado que importa.
