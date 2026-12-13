# Arquitetura — Idade Pronta
PWA estático: `index.html` + `src/main.js` (UI, textContent) + `src/lib/diagnostic.js` (núcleo puro: tipos de serviço, perguntas, score, gaps, plano, checklist, import/export validado) + `src/styles.css` (violeta + rosa-suave + branco quente). Estado demo em `localStorage`; service worker cacheia só shell/assets. Sem servidor, sem rede de dados, sem dado de criança.
