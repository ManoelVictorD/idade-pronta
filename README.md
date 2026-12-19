# Idade Pronta

**Diagnóstico de prontidão para o ECA Digital e o Guia ANPD de aferição de idade** — questionário por tipo de serviço, score de prontidão, gaps priorizados, plano de ação com prazos até **17/03/2027** e checklist exportável. Demo SaaS multi-empresa **100% local**: contas são só demonstração neste aparelho e **nenhum dado real de criança é pedido, coletado ou enviado — nunca**.

> ⚠️ **Não é parecer jurídico.** É um diagnóstico orientativo de prontidão. Decisões de conformidade exigem análise do caso concreto por profissional habilitado e leitura do Guia oficial da ANPD.

**Demo:** https://manoelvictord.github.io/idade-pronta/

## Captura de tela

![Captura de tela da interface do projeto](tests/visual-baselines/desktop.png)

## A dor

Em 09/12/2026 a ANPD publicou o Guia Orientativo sobre Mecanismos de Aferição de Idade. Fornecedores têm até 17/03/2027 (um ano de vigência do ECA Digital) para se adaptar; a fiscalização específica das soluções de aferição começa em 18/03/2027. A maioria das empresas não sabe nem por onde começar: aferir ou não? verificação, estimativa ou inferência? o que a loja de apps já faz por mim? O Idade Pronta transforma o Guia em perguntas respondíveis em minutos — sem tocar em dado de criança nenhuma.

## Como usar

1. Escolha (ou crie) uma **empresa demo** e o **tipo de serviço** (rede social, jogos, streaming, e-commerce, educação, app infantil, loja de apps/SO, conteúdo restrito a 18+, outro) — cada um com risco-base.
2. Responda às 18 perguntas (Sim / Parcial / Não / Não se aplica) em 7 dimensões: risco, mecanismo, privacidade, inclusão, transparência, cadeia de responsabilidade e governança.
3. Veja o **score (0–100)**, o score por dimensão, a cobertura e os **gaps** priorizados por peso.
4. Abra o **plano de ação**: 4 fases com prazos (15/01/2027 → 19/02/2027 → 10/03/2027 → 17/03/2027).
5. **Exporte** o checklist em Markdown/CSV ou as empresas em JSON (importável de volta, com validação).

Tudo roda no navegador (PWA offline). Os dados demo ficam no `localStorage` do aparelho.

## O que o diagnóstico cobre (síntese do Guia)

- **Abordagem baseada em risco** — baixo risco pode não exigir aferição; conteúdo proibido a menores de 18 exige verificação confiável; autodeclaração isolada não é método confiável.
- **Três mecanismos** — verificação (alta confiabilidade), estimativa (probabilidade) e inferência (contexto), isolados ou em camadas, proporcionais ao risco.
- **Seis requisitos gerais** do decreto — proporcionalidade; acurácia, robustez e confiabilidade; privacidade e proteção de dados; inclusão e não discriminação; transparência e auditabilidade; interoperabilidade.
- **Cadeia de responsabilidade** (art. 15) — lojas de apps e sistemas operacionais aferem primeiro e fornecem sinais de idade; demais fornecedores complementam.
- **Minimização** — aferir faixa etária sem revelar identidade; nunca usar dado de aferição para publicidade/perfilamento.

## Fontes (com data)

- ANPD — “ANPD publica Guia sobre Mecanismos de Aferição de Idade e estende prazo para plataformas se adaptarem”, gov.br, **publicado em 09/12/2026**: https://www.gov.br/anpd/pt-br/assuntos/noticias/anpd-publica-guia-sobre-mecanismos-de-afericao-de-idade-e-estende-prazo-para-plataformas-se-adaptarem-a-implantacao-dessas-solucoes
- Lei nº 15.211/2025 (ECA Digital), em vigor desde 17/03/2026; Decreto nº 12.880/2026 (regulamentador) — conforme fontes de 09–10/12/2026; confira o texto oficial vigente.
- Apoio de leitura (09–10/12/2026): Mattos Filho, Pinheiro Neto e Felsberg sobre o Guia.
- **A verificar:** tabelas e requisitos finos por tecnologia do Guia devem ser conferidos no documento oficial da ANPD — este app não reproduz o Guia inteiro nem o substitui.

## Limites honestos

- Score é **heurística de prontidão**, não certificação nem garantia de conformidade.
- Não implementa aferição de idade de verdade — e nunca deve receber dado de criança.
- Multi-empresa é **demo local** (sem servidor, sem login real, sem sincronização).
- Prazos das fases intermediárias são sugestão de planejamento; o prazo oficial é 17/03/2027.

## Desenvolvimento

```bash
npm ci
npm test        # 30+ testes (scoring, prazos, checklist, importação)
npm run fuzz    # 2000 iterações hostis em respostas/importação
npm run build   # Vite → dist/
```

Segurança: ver [SECURITY.md](SECURITY.md) e [THREAT-MODEL.md](THREAT-MODEL.md). Licença MIT.

- **Canary token (A49):** tripwire de detecção — https://canarytokens.com/traffic/gfu13smdiivc0tkjyp9sr63is/index.html — se alguém acessar essa URL, um alerta vai para o e-mail de monitoramento do mantenedor. Tipo URL, nunca credencial; a URL nunca é acessada por nós.


Matriz de camadas de testes (baseline A65): [docs/MATRIZ-TESTES.md](docs/MATRIZ-TESTES.md).
