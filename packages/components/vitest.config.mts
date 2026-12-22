import { defineConfig } from 'vitest/config';
import { stencilVitestPlugin } from '@stencil/vitest/plugin';

// Spec tests: @stencil/vitest compiles each component source file on the fly
// (custom element output) and registers it when the test imports it.
export default defineConfig({
  plugins: [stencilVitestPlugin()],
  test: {
    environment: 'stencil',
    include: ['src/**/*.spec.{ts,tsx}'],
    setupFiles: ['./test-setup.ts'],
  },
});
