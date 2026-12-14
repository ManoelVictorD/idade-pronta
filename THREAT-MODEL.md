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

## Cobertura por catálogo de ameaças (A57–A64) — 13/12/2026

Fechamento da auditoria integral: cobertura declarada **por catálogo e por
superfície**, nunca absoluta. Catálogos: OWASP Top10 2025/ASVS 5/API 2023/
LLM+Agentic 2026/MCP, MITRE ATT&CK/ATLAS, CWE Top25 2025, NIST CSF2/SSDF/
AI RMF, CIS v8.1, CISA KEV, STRIDE/LINDDUN, SLSA v1.2, LGPD/ANPD.
Superfície deste repo: web.
Nível ASVS (A58): L1 aplicável (estático/sem login). Achado mapeia ASVS+OWASP+CWE.
Evidência automatizada presente: Gitleaks+TruffleHog `--results=verified,unknown` (action injeta `--fail`; repetir a flag quebra o CLI — provado em log 13/12); SBOM CycloneDX em CI; ZAP baseline agendado; uptime horário Pages (A28); console silencioso A39 em CI.
KEV∩inventário (A60): catálogo CISA KEV 2026.12.11 (11/12/2026) × alertas
Dependabot abertos = **0 matches** em 13/12/2026 (alertas abertos: 0).
SLSA (A61): sem release pública binária: N/A registrado (A61); SBOM em CI cobre o inventário. LLM/agente (A59): sem LLM/agente/MCP neste repo: linhas 14–17/36–37 N/A por superfície (A59).
Humano (A63): callback em número conhecido + dupla aprovação para mudança
sensível; voz/vídeo/rosto não autenticam. Resposta (A64): plano em
`INCIDENT-RESPONSE.md`; tabletop simulado registrado em 13/12/2026,
próximo trimestral até 2027-03-13; restore drill onde houver dados
persistentes (ver exceções/gatilhos neste documento, se houver).
Toda vulnerabilidade, ainda que improvável, entra na matriz ou é N/A por
superfície inexistente — probabilidade baixa nunca exclui ameaça.

| # | Ameaça (catálogo) | Aplicação | Prevenção/detecção/teste/evidência ou motivo do N/A |
|---|---|---|---|
| 1 | Broken Access Control/IDOR/BOLA | N/A | superfície inexistente neste repo (auth/backend) — nunca por improbabilidade |
| 2 | Misconfiguration/headers/CSP | aplicável | controles da baseline + evidência em CI (ver acima) |
| 3 | Supply chain/pacote malicioso | aplicável | controles da baseline + evidência em CI (ver acima) |
| 4 | Injection | N/A | superfície inexistente neste repo (backend/ia/mcp) — nunca por improbabilidade |
| 5 | XSS | aplicável | controles da baseline + evidência em CI (ver acima) |
| 6 | SSRF | N/A | superfície inexistente neste repo (backend/mcp) — nunca por improbabilidade |
| 7 | Auth quebrada/credential stuffing | N/A | superfície inexistente neste repo (auth) — nunca por improbabilidade |
| 8 | Phishing/deepfake IA (humano) | aplicável | controles da baseline + evidência em CI (ver acima) |
| 9 | Segredo vazado | aplicável | controles da baseline + evidência em CI (ver acima) |
| 10 | Crypto fraca/JWT | N/A | superfície inexistente neste repo (auth/backend) — nunca por improbabilidade |
| 11 | Desserialização/upload/path traversal | aplicável | importação JSON colado/localStorage é desserialização não confiável: teto 200k, schema manual estrito, teto 20 empresas (`src/main.js:85-87`, `src/lib/diagnostic.js:122-135`); teste adversário/fuzz em `tests/`+`scripts/fuzz.mjs` |
| 12 | XXE/zip-slip | N/A | superfície inexistente neste repo (backend/desktop) — nunca por improbabilidade |
| 13 | Rate limit/custo/DoS | N/A | superfície inexistente neste repo (backend/ia/mcp) — nunca por improbabilidade |
| 14 | Prompt injection | N/A | superfície inexistente neste repo (ia/mcp) — nunca por improbabilidade |
| 15 | Excessive agency/tool misuse MCP | N/A | superfície inexistente neste repo (ia/mcp) — nunca por improbabilidade |
| 16 | Tool poisoning/memória/RAG | N/A | superfície inexistente neste repo (ia/mcp) — nunca por improbabilidade |
| 17 | Vazamento prompt/PII em LLM | N/A | superfície inexistente neste repo (ia/mcp) — nunca por improbabilidade |
| 18 | Modelo ML malicioso/pickle | N/A | superfície inexistente neste repo (ia/ml) — nunca por improbabilidade |
| 19 | CI/CD poisoning/PPE | aplicável | controles da baseline + evidência em CI (ver acima) |
| 20 | Conta bot/GitHub roubada | aplicável | controles da baseline + evidência em CI (ver acima) |
| 21 | KEV sem patch | aplicável | controles da baseline + evidência em CI (ver acima) |
| 22 | Container/K8s privilegiado | N/A | superfície inexistente neste repo (docker/k8s) — nunca por improbabilidade |
| 23 | Cloud IAM/rede exposta | N/A | superfície inexistente neste repo (cloud/k8s) — nunca por improbabilidade |
| 24 | IoT credencial/OTA/debug | N/A | superfície inexistente neste repo (iot) — nunca por improbabilidade |
| 25 | Mobile storage/pinning | N/A | superfície inexistente neste repo (mobile) — nunca por improbabilidade |
| 26 | Desktop auto-update/segredo binário | N/A | superfície inexistente neste repo (desktop) — nunca por improbabilidade |
| 27 | Insider/offboarding | aplicável | controles da baseline + evidência em CI (ver acima) |
| 28 | Físico: tela/dispositivo | aplicável | controles da baseline + evidência em CI (ver acima) |
| 29 | Privacidade/LGPD/RIPD | aplicável | dado local de empresas (nome/respostas) em localStorage/export-import JSON (`src/main.js:7,10,82-85`, `src/lib/diagnostic.js:122-138`): minimização (só nome/tipo/respostas, teto 20 empresas), sem envio a servidor, sem dado de criança; detecção: revisão de export; teste: `tests/` importação fail-closed + fuzz `scripts/fuzz.mjs` |
| 30 | Webhook replay/pagamento | N/A | superfície inexistente neste repo (pagamento) — nunca por improbabilidade |
| 31 | Race/TOCTOU | N/A | superfície inexistente neste repo (auth/backend) — nunca por improbabilidade |
| 32 | DNS takeover/email spoof | aplicável | controles da baseline + evidência em CI (ver acima) |
| 33 | Localhost/dev server exposto | aplicável | controles da baseline + evidência em CI (ver acima) |
| 34 | Extensão editor/navegador maliciosa | aplicável | controles da baseline + evidência em CI (ver acima) |
| 35 | Malware que chama LLM/agente atacante | aplicável | controles da baseline + evidência em CI (ver acima) |
| 36 | Data poisoning/backdoor | N/A | superfície inexistente neste repo (ia/ml) — nunca por improbabilidade |
| 37 | Roubo de modelo/inferência | N/A | superfície inexistente neste repo (ia) — nunca por improbabilidade |
| 38 | Backup/ransomware/restore | aplicável | backup/restore = export/import JSON local validado (`src/lib/diagnostic.js:122-138`, teto 200k em `src/main.js:85`); sem servidor/ransomware de backend; restore corrompido cai no demo sem quebrar (`src/main.js:7`); teste de importação em `tests/` |
| 39 | Log forjado/ausente | N/A | superfície inexistente neste repo (auth/backend) — nunca por improbabilidade |
| 40 | Licença/acessibilidade/performance | aplicável | controles da baseline + evidência em CI (ver acima) |
