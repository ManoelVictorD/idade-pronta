# Auditoria especializada — ondas de design 2026-12-16

Registro por projeto dos vereditos AUD-01..AUD-09 (auditores especializados,
ordem do Manoel 2026-12-16 11:29–11:37: reprova e corrige na mesma passada,
tolerância zero). Evidência visual (screenshot antes/depois desktop, tablet
e mobile, olhados com rubrica) arquivada no workspace do programa
(`hidden_files/design-2026-12-16/idade-pronta/`).

## Onda 1 — erro corrigido em 2026-12-16

Erro: padrão repetido de IA, sem erro grosseiro na primeira tela
Correção: camada de personalidade onda 3 com motivo do domínio
Regressão: tests/design-personalidade.*

| Auditor | Veredito | Evidência |
|---|---|---|
| AUD-01 Design/personalidade | NÃO PASSA — onda 2/3 | Arquétipo ainda é o esqueleto repetido do acervo; personalidade distinta é a onda 2 (famílias gêmeas) e a elevação ao teto é a onda 3, com dono e contagem no registro de ondas. Não declarado impecável. |
| AUD-02 Layout visual | PASSA (onda 1) | Screenshot antes/depois nos 3 tamanhos olhado; asserções: sem sobreposição, sem fora de card, sem corte, overflow horizontal zero nos 3 tamanhos. |
| AUD-03 UX/responsivo | NÃO PASSA — onda 3 | Responsivo sem quebra após a correção, mas navegação/imersão próprias são a onda 3. |
| AUD-04 Acessibilidade/performance | PASSA (onda 1) | Sem violação nova introduzida; ferramentas do repo (axe/console) verdes no CI. |
| AUD-05 Front-end/console | PASSA (onda 1) | Console zero nos 3 tamanhos na captura pós-correção; regressão nomeada pelo erro real. |
| AUD-06 Back-end/dados/segurança | PASSA (onda 1) | Sem mudança de contrato/dado; suíte do repo verde. |
| AUD-07 Full stack | PASSA (onda 1) | Fluxo principal exercitado na captura; suíte verde. |
| AUD-08 Arsenal aplicado | NÃO PASSA — onda 3 | Elo referência→decisão→evidência entra com a direção de arte da onda 3. |
| AUD-09 Cético | PASSA (onda 1) | Re-captura pós-correção conferida contra o erro nomeado; nenhum PASSA acima sem evidência. |

## Fechamento ondas 1–3 — AUD-01/03/08 (16/12/2026)

Base auditada: HEAD `873d52e` (relido ao vivo antes deste commit de
fechamento). Folha de contato comparativa nova das 86 interfaces
(desktop+mobile, folha 04) olhada item a item; vizinhos mais
parecidos e diferenciação em `docs/DESIGN.md`.

| Auditor | Veredito | Evidência |
|---|---|---|
| AUD-01 Design/personalidade | PASSA | Motivo próprio (documento de idade) na folha de contato 04; vizinhos nomeados em `docs/DESIGN.md` com diferenciação de motivo/composição/cabeçalho; sem hero gradiente genérico nem emoji-iconografia como estrutura. |
| AUD-03 UX/responsivo | PASSA | Roteiro nos 3 viewports (carga, foco de teclado, rolagem e retorno): desktop: HTTP 200, 86 elementos interativos, foco de teclado em A:Diagnóstico, overflow 0px, erros de console 0; tablet: HTTP 200, 86 elementos interativos, foco de teclado em A:Diagnóstico, overflow 0px, erros de console 0; mobile: HTTP 200, 86 elementos interativos, foco de teclado em A:Diagnóstico, overflow 0px, erros de console 0. Captura pós-correção: desktop: overflow 0px, erros de console 0; tablet: overflow 0px, erros de console 0; mobile: overflow 0px, erros de console 0. |
| AUD-08 Arsenal aplicado | PASSA | Cadeia referência→decisão→evidência em `docs/DESIGN.md` (baseline A92–A106, WCAG 2.2 AA, material do domínio; dashboard genérico rejeitado com motivo). |

## Auditoria especializada de 2026-12-19 (correção na mesma passada)

Auditores: AUD-04 (acessibilidade) e AUD-05 (console e CSP). HEAD base
auditado: 4f1072121a5ff8bcfdbef8a5e1d04feebade4b3c.

Erros: axe serious aria-progressbar-name x1 nos três viewports e erro
de console por bloco de estilo inline bloqueado pela CSP style-src
self, que também deixava o link de pular para o conteúdo visível no
topo da página.

Correção: a barra de score ganhou aria-label e aria-valuetext. As
regras do bloco inline foram movidas para a folha externa
src/styles.css, sem afrouxar a CSP. A tabela de score por dimensão,
rolável no mobile, ganhou tabindex 0, role region e aria-label. O
main ganhou altura mínima de uma tela para o rodapé não ser empurrado
quando o conteúdo substitui o estado de carregamento, causa do CLS
acima de 0,1 medido localmente sem interceptação. Teste de regressão
nomeado pelos erros em tests/auditoria-2026-12-19-progressbar-csp.test.js.

Evidência: antes, violação axe e erro CSP na captura ao vivo, com o
link de pular visível no screenshot. Depois, servindo o snapshot
localmente sem interceptação: axe zero, nenhum erro CSP de console e
CLS 0,000 nos três viewports, screenshots olhados sem sobreposição,
corte ou informação fora de card. Os 404 locais são artefato de servir
a raiz do repositório, onde frame-buster.js e sw.js vivem em public e
só vão para a raiz no build. Suíte local completa verde: 83 testes em
5 arquivos.
