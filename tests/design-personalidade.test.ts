import { readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
const css = readFileSync('src/styles.css', 'utf8');
describe('personalidade onda 3', () => { it('documento de idade', () => { expect(css).toContain('Personalidade onda 3'); }); });
