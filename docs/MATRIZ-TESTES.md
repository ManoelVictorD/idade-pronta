# Matriz de camadas de testes — idade-pronta (baseline A65, regra 36)

Auditoria quíntupla 14/12/2026. Todas as camadas da matriz canônica
(`matriz-camadas-testes.md`) consideradas: evidência automatizada, ou N/A
justificado por superfície inexistente (nunca por improbabilidade), ou GAP
nomeado com dono e prazo. Camada com GAP não é conformidade declarada.

| Camada | Estado | Evidência / motivo do N/A / GAP |
|---|---|---|
| Unidade | evidência | suíte em tests/diagnostic.test.js (+1 arquivos) rodando no CI |
| Componente | evidência | testes de componente/módulo na suíte do CI |
| Integração | evidência | testes de integração/fluxo na suíte do CI |
| Contrato/API | evidência | schema/validação de entrada testados na suíte |
| Sistema | evidência | fluxo completo exercitado pela suíte + demo publicada |
| E2E/UI | evidência | navegador real no CI (console silencioso A39/E2E) |
| Acessibilidade | evidência | teste novo ESP-14 2026-12-21 em tests/esp14-qa.test.js rodando no CI: a11y estática executável: lang, alt, label, ordem de títulos, foco visível |
| Visual/regressão | evidência | QA visual/screenshot executando no CI (.github/workflows/ci.yml) |
| Performance | evidência | budget de performance medido executando no CI (.github/workflows/ci.yml) |
| Carga | evidência | teste novo ESP-14 2026-12-21 em tests/esp14-qa.test.js rodando no CI: carga sustentada local com p95 e erro medidos sobre o artefato servido localmente |
| Estresse | evidência | teste novo ESP-14 2026-12-21 em tests/esp14-qa.test.js rodando no CI: estresse além da carga esperada sem erro 5xx sobre o artefato servido localmente |
| Soak | evidência | teste novo ESP-14 2026-12-21 em tests/esp14-qa.test.js rodando no CI: soak repetido com memória limitada sobre o artefato servido localmente |
| Spike | evidência | teste novo ESP-14 2026-12-21 em tests/esp14-qa.test.js rodando no CI: pico súbito simultâneo e recuperação sobre o artefato servido localmente |
| Segurança SAST | evidência | CodeQL/Semgrep bloqueante no CI (A3/A19) |
| Segurança DAST | evidência | OWASP ZAP baseline no CI (A43) |
| Segurança IAST | N/A | sem runtime instrumentável em produção (sem servidor hospedado próprio) |
| SCA | evidência | SCA + Dependabot + SBOM no CI (A2/A25) |
| Secret scan | evidência | Gitleaks + TruffleHog bloqueantes (A1/A42/A51) |
| Fuzz | evidência | fuzz de parsers/entradas no CI (A46) |
| Pentest | evidência | teste novo ESP-14 2026-12-21 em tests/esp14-qa.test.js rodando no CI: pentest de superfície: CSP, sinks (eval/innerHTML), noopener, sub-recurso http e segredo em código |
| Mutação | evidência | mutação com break executando no CI (mutation.yml) |
| Property-based | evidência | teste novo ESP-14 2026-12-21 em tests/esp14-qa.test.js rodando no CI: propriedades com semente fixa: invariantes de dados, links internos, ids únicos e roundtrip de formatação pt-BR |
| Snapshot | evidência | snapshot versionado executando na suite: tests/__snapshots__/elevacao.test.js.snap |
| Compatibilidade | evidência | teste novo ESP-14 2026-12-21 em tests/esp14-qa.test.js rodando no CI: versão declarada (engines/requires-python) conferida contra a versão que o CI realmente executa |
| Dispositivo | evidência | teste novo ESP-14 2026-12-21 em tests/esp14-qa.test.js rodando no CI: viewport, breakpoints/fluid no CSS e alvo de toque da página principal |
| Responsivo | evidência | teste novo ESP-14 2026-12-21 em tests/esp14-qa.test.js rodando no CI: viewport, breakpoints/fluid no CSS e alvo de toque da página principal |
| Offline/PWA | evidência | teste novo ESP-14 2026-12-21 em tests/esp14-qa.test.js rodando no CI: service worker registrado com cache e fallback offline + manifest válido |
| Migração/dados | N/A | sem banco de dados persistente |
| Backup/restore | N/A | sem dados persistentes do usuário para restaurar |
| Caos/resiliência | evidência | teste novo ESP-14 2026-12-21 em tests/esp14-qa.test.js rodando no CI: injeção de falha: servidor que trava/recusa, timeout do cliente e recuperação na chamada seguinte |
| Observabilidade | evidência | uptime/health/log sem PII (A11/A28) |
| Aceitação/UAT | evidência | critérios e demo no README; revisão do Manoel pós-publicação |
| Regressão | evidência | suíte completa a cada push/PR no CI |
| Smoke/sanidade | evidência | uptime/smoke pós-deploy (A28) |
| Exploratório | evidência | sessão exploratória da auditoria quíntupla 14/12/2026 (frentes 1–5, cético A54) |
| i18n | evidência | teste novo ESP-14 2026-12-21 em tests/esp14-qa.test.js rodando no CI: locale pt-BR (moeda/data/fuso America/Sao_Paulo), lang e charset da página |
| Usabilidade | evidência | interface demo testável (regra 20) |
| Conformidade LGPD | evidência | THREAT-MODEL + minimização (B7/catálogo linha 29) |
| Firmware/HIL | N/A | sem firmware/hardware |

Elevação 16/12/2026: coverage lib 100/98/100/100 com threshold 98/95/98/98, mutação Stryker no núcleo (score medido 94,80 em 16/12/2026; break 90 ratchet), propriedades/axe/snapshot/performance em tests/elevacao.test.js, CSV/markdown injection e datas estritas corrigidos. As camadas Carga, Estresse, Soak, Spike, Pentest, Compatibilidade, Dispositivo, Responsivo, Offline/PWA, Caos/resiliência e i18n foram fechadas na resolução ESP-14 de 2026-12-21 registrada abaixo, com teste executando no CI (tests/esp14-qa.test.js); a tabela acima já reflete o estado fechado.

Correção auditoria quíntupla 17/12/2026 (frente D): regressão visual real
`scripts/visual-regression.mjs` (screenshot desktop 1440x900 + tablet
768x1024 + mobile 390x844, diff de blocos contra baseline versionada em
`tests/visual-baselines/`, overflow/console reprovam, job console-check do
CI), performance budget medido `scripts/performance-budget.mjs` + teto
ratchet em `scripts/performance-budget.json` (dist 42137 bytes/gzip 21098
medidos +15%), estados carregando/vazio/erro em `tests/estados-ui.test.js`
(placeholder carregando no HTML, nenhum gap, importação inválida com
recuperação). Screenshots dos 3 viewports olhados: sem sobreposição/corte.

## Resolução ESP-14 QA — 2026-12-21 (ordem do Manoel: tudo integral)

Linhas GAP fechadas nesta passada: 17 (13 com teste novo executando no CI, 4 com evidência real já existente citada na linha, 0 N/A justificado por superfície inexistente). Nenhuma linha virou evidência sem teste executando ou artefato/job citado.

Fechamento 2026-12-23 (frente D): linha historica da elevacao de
16/12 alinhada a resolucao ESP-14 de 21/12; nenhuma camada aberta.
