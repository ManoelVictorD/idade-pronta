# Produto: Idade Pronta

Diagnóstico de prontidão ECA Digital / Guia ANPD de aferição de idade (09/12/2026): questionário por tipo de serviço, score, gaps, plano até 17/03/2027 e checklist exportável: demo local multi-empresa, sem coletar dado de criança.

## Persona
Quem sente a dor que este projeto resolve, no contexto de uso real
descrito no README. Sem persona inventada além do uso documentado.

## Métrica de sucesso
A tarefa principal conclui sem erro e sem vazamento: suíte verde,
console limpo, demonstração abrindo e fluxo principal executável de
ponta a ponta por um usuário novo seguindo o "Como usar".

## Critérios de aceite
- Fluxo principal funciona como documentado, com estados de erro claros.
- Nenhum dado sai do dispositivo/serviço sem necessidade declarada
  (ver PRIVACY.md quando aplicável).
- Acessível por teclado, com foco visível e movimento reduzido.
- Regressão coberta por teste automatizado no CI.

## ESP-01 Produto: árvore de oportunidade e solução (OST)

North Star (definição registrada, sem telemetria afirmada): diagnósticos de prontidão concluídos com plano de ação exportado por empresa avaliada, definição registrada sem telemetria coletada hoje.

Oportunidades a partir da dor real:
- empresa não sabe se precisa aferir idade nem qual mecanismo cabe no seu risco
- prazo de 17/03/2027 chega sem plano e a fiscalização começa no dia seguinte
- diagnóstico que pede dado de criança cria o problema que deveria evitar
- score sem gap priorizado não vira tarefa com dono e prazo

Soluções comparadas:

| Solução | Decisão | Motivo |
|---|---|---|
| questionário por tipo de serviço com score, gaps e plano em 4 fases, 100 por cento local | adotada | transforma o Guia da ANPD em perguntas respondíveis sem tocar em dado de criança |
| consultoria jurídica completa como único caminho | recomendada em paralelo para decisão final | necessária no caso concreto, mas não escala como primeiro passo |
| implementar aferição de idade de verdade no produto | descartada | fora do escopo e exigiria dado sensível de menor |
| checklist genérico em PDF sem score por dimensão | descartada | não prioriza gap nem adapta ao tipo de serviço |

Hipótese: 18 perguntas em 7 dimensões bastam para a empresa sair com os três gaps mais urgentes nomeados. Teste de suposição: responsável por serviço digital responde sem ajuda e lista as próximas ações; limiar hipotético de nomear mecanismo e prazo sem consultar o Guia inteiro. Sem amostra coletada.

## ESP-01 Produto: Kano (hipótese, sem amostra)

Classificação hipotética de produto, sem questionário aplicado e sem coeficiente inventado. Regra: funcionalidade Obrigatória incompleta reprova o lançamento; Indiferente e Reversa só permanecem com a justificativa registrada na tabela.

| Funcionalidade | Classe Kano | Justificativa |
|---|---|---|
| nenhum dado real de criança pedido, coletado ou enviado | Obrigatória | é a linha que o produto nunca cruza |
| aviso de que não é parecer jurídico | Obrigatória | score orientativo não pode parecer certificação |
| questionário por tipo de serviço com risco-base | Unidimensional | quanto mais aderente ao serviço, mais útil o diagnóstico |
| gaps priorizados por peso com score por dimensão | Unidimensional | priorização melhor gera plano melhor |
| plano de ação em 4 fases com prazos até 17/03/2027 | Atrativa | converte diagnóstico em calendário |
| exportação de checklist em Markdown e CSV e empresas em JSON | Atrativa | leva o resultado para a ferramenta da equipe |
| demo multi-empresa local no localStorage | Indiferente | conveniência de demonstração; justificada sem servidor nem login real |
| coleta de documento de identidade para testar aferição | Reversa | criaria risco com dado de menor e foge do escopo; proibido |
| selo de conformidade gerado pelo score | Reversa | prometeria garantia que heurística não sustenta; recusado |

## ESP-01 Produto: CD3 (custo de atraso dividido pela duração)

Custo de atraso por semana em ordem de grandeza declarada como estimativa de produto (unidade relativa de 1 a 10), sem dado financeiro medido. Duração até resultado utilizável em semanas. Fila ordenada da maior para a menor razão.

| Item candidato | Custo de atraso por semana (estimativa) | Duração até utilizável (semanas) | CD3 |
|---|---:|---:|---:|
| relatório executivo de uma página para diretoria | 8 | 1 | 8,00 |
| atualização do questionário quando a ANPD publicar tabelas finas por tecnologia | 10 | 2 | 5,00 |
| trilha de leitura do Guia por dimensão com links oficiais | 5 | 1 | 5,00 |
| lembretes locais das fases do plano com exportação para agenda | 7 | 2 | 3,50 |
| comparativo entre empresas demo para consultoria atender vários clientes | 6 | 2 | 3,00 |

## ESP-01 Produto: pré-mortem

Premissa: daqui a um ano o produto fracassou de forma espetacular e pública. Causas plausíveis específicas e a resposta de cada uma:

- Causa: empresa trata score alto como garantia de conformidade e para de se preparar. Resposta: mitigação: limites honestos no README e na tela de resultado; dono: mantenedor.
- Causa: Guia da ANPD muda e o questionário fica defasado sem aviso. Resposta: sinal precoce: data da fonte exibida; decisão: revisar a cada publicação oficial; dono: mantenedor.
- Causa: usuário digita dado real de criança em campo livre da empresa demo. Resposta: mitigação: nenhum campo pede dado de criança e aviso permanente; dono: mantenedor.
- Causa: prazo intermediário sugerido é lido como prazo oficial. Resposta: mitigação: rotular sugestão de planejamento e destacar 17/03/2027; dono: mantenedor.
- Causa: tipo de serviço mal escolhido gera risco-base errado e plano frouxo. Resposta: mitigação: descrição de cada tipo com exemplos; sinal precoce: respostas incompatíveis com o tipo; dono: mantenedor.
