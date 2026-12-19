/**
 * Regressão auditoria especializada 19/12/2026 (AUD-04/AUD-05): axe
 * serious aria-progressbar-name e erro de console CSP por bloco <style>
 * inline sob style-src 'self'. Sem afrouxar a CSP.
 */
import { readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';

const html = readFileSync(new URL('../index.html', import.meta.url), 'utf8');
const css = readFileSync(new URL('../src/styles.css', import.meta.url), 'utf8');
const main = readFileSync(new URL('../src/main.js', import.meta.url), 'utf8');

describe('auditoria 19/12/2026: aria-progressbar-name e CSP inline style', () => {
  it('progressbar tem nome acessível e valor textual', () => {
    expect(main).toContain("setAttribute('aria-label','Score de prontidão')");
    expect(main).toContain("setAttribute('aria-valuetext'");
  });
  it('index.html não tem bloco <style> inline e a CSP continua style-src self', () => {
    expect(html).not.toContain('<style');
    expect(html).toContain("style-src 'self'");
    expect(html).not.toContain('unsafe-inline');
  });
  it('regras do skip-link vivem na folha externa', () => {
    expect(css).toContain('.skip-link{position:absolute;left:-9999px');
    expect(css).toContain('.skip-link:focus{left:0}');
  });
  it('tabela rolável no mobile é focável e nomeada', () => {
    expect(main).toContain('tab.tabIndex=0');
    expect(main).toContain("tab.setAttribute('aria-label'");
  });
});
