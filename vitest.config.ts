// Vitest config for the unit tests in tests/. Kept separate from vite.config.ts
// (the renderer build, rooted at src/renderer) so neither affects the other.
import { defineConfig } from 'vitest/config';

export default defineConfig({
  test: {
    environment: 'node',
    include: ['tests/**/*.test.ts'],
  },
});
