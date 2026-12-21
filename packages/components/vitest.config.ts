import { defineConfig } from 'vitest/config';
import { stencilSpecTransform } from './vitest-stencil-transform';

export default defineConfig({
  plugins: [stencilSpecTransform()],
  test: {
    globals: true,
    environment: 'stencil',
    include: ['src/**/*.spec.{ts,tsx}'],
    setupFiles: ['./test-setup.ts'],
  },
});
