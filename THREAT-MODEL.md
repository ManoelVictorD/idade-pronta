# Threat model — Idade Pronta

## O que é
PWA estático (Vite + JS puro) de diagnóstico de prontidão ECA Digital/Guia ANPD. Sem servidor, sem conta real, sem API. Multi-empresa é demo local (`localStorage`). **Nunca coleta dado de criança** — só respostas de governança (sim/parcial/não) e nome fictício de empresa.

## Ativos
- Respostas demo no aparelho do usuário; integridade do diagnóstico (score/gaps/plano); reputação (não passar por parecer jurídico).

## Ameaças e mitigações
- **XSS via nome de empresa/importação** → renderização só com `textContent`, `textoSeguro` remove `<>"` e controles, CSP `script-src 'self'` sem inline, importação validada por schema (versão, máx. 20 empresas, respostas em allowlist).
- **JSON importado hostil** → `validarImportacao` rejeita tipo/versão errados; fuzz de 2000 iterações em respostas/importação no CI.
- **Dado sensível inserido por engano** → avisos claros; nada sai do aparelho (sem rede além do próprio Pages); service worker cacheia só shell/assets.
- **Clickjacking** → frame-buster JS (Pages não permite header; `frame-ancestors` fora da meta CSP — A39, console silencioso verificado).
- **Supply chain** → actions pinadas por SHA + `actions.lock` (transitivas), Dependabot, gitleaks (A51 `[extend] useDefault=true`), TruffleHog, Semgrep+CodeQL, Trivy, npm audit, Socket Firewall, Scorecard, ZAP semanal, uptime.
- **Conclusão jurídica indevida** → aviso “não é parecer jurídico” na UI, no README e no checklist exportado; fontes com data e itens “a verificar”.

## Baseline
Seções 1 + 3 (site estático/PWA) da baseline A1–A54; itens de servidor/banco são N/A por não haver servidor — registrado aqui, sem exceção de item aplicável. Console totalmente silencioso (A39) verificado em CI e ao vivo.

- **Canary token (A49) PLANTADA 13/12/2026:** https://canarytokens.com/traffic/gfu13smdiivc0tkjyp9sr63is/index.html — alerta para o e-mail de monitoramento do mantenedor se acessada. Tipo URL (nunca credencial); nunca acessada por nós.