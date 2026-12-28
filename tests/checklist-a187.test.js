// ESP-14 QA (A187, 28/12/2026): teste baseado em lista de verificação,
// ISTQB CTFL v4.0, seção 4.4.3. Regra central: nível de prontidão.
// Lista: cobertura baixa bloqueia o selo; fronteiras 85, 60 e 35;
// cobertura de 80 libera o nível pronto; entrada inválida não vira selo.
// Cobertura declarada: 6 itens da lista, todos exercitados abaixo.
import { describe, expect, it } from 'vitest';
import { nivelProntidao } from '../src/lib/diagnostic.js';

const LISTA = [
  [100, 49, 'incompleto'],
  [85, 80, 'pronto'],
  [84, 100, 'avancado'],
  [60, 100, 'avancado'],
  [35, 100, 'em-andamento'],
  [34, 100, 'critico'],
];

describe('lista de verificação do nível de prontidão', () => {
  it.each(LISTA)('score %s com cobertura %s resulta em %s', (score, cobertura, id) => {
    expect(nivelProntidao(score, cobertura).id).toBe(id);
  });
  it('score ausente nunca recebe selo de pronto', () => {
    expect(nivelProntidao(Number.NaN, 100).id).toBe('incompleto');
  });
});
