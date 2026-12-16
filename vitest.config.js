import { defineConfig } from 'vitest/config';

export default defineConfig({
  test: {
    include: ['tests/**/*.test.js'],
    environment: 'node',
    coverage: {
      provider: 'v8',
      include: ['src/lib/**/*.js'],
      reporter: ['text', 'json-summary'],
      // Medido 16/12/2026: 100/98/100/100 — régua só sobe.
      thresholds: { statements: 98, branches: 95, functions: 98, lines: 98 },
    },
  },
});
