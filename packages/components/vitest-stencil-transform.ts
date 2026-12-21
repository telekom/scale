import { transpileSync } from '@stencil/core/compiler';
import type { Plugin } from 'vite';

/**
 * Vite plugin that compiles Stencil component files (`.tsx`) for `newSpecPage`.
 * It uses the same options as the old Jest preprocessor (`compilerstatic` metadata,
 * test core import, no styles, no proxy), but outputs ESM for Vitest.
 */
export function stencilSpecTransform(): Plugin {
  return {
    name: 'scale-stencil-spec-transform',
    enforce: 'pre',
    transform(code, id) {
      const file = id.split('?')[0];
      if (!file.endsWith('.tsx') || file.includes('/node_modules/')) {
        return null;
      }
      const result = transpileSync(code, {
        file,
        componentExport: null,
        componentMetadata: 'compilerstatic',
        coreImportPath: '@stencil/core/internal/testing',
        currentDirectory: process.cwd(),
        module: 'esm',
        proxy: null,
        sourceMap: true,
        style: null,
        styleImportData: 'queryparams',
        target: 'es2017',
        transformAliasedImportPaths: false,
      });
      const errors = result.diagnostics.filter((d) => d.level === 'error');
      if (errors.length > 0) {
        throw new Error(
          `[stencil-spec-transform] ${file}\n` +
            errors.map((d) => d.messageText).join('\n')
        );
      }
      return { code: result.code, map: result.map as any };
    },
  };
}
