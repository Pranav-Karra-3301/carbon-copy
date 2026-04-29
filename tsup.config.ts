import { defineConfig } from 'tsup';
import { readFileSync, writeFileSync, mkdirSync } from 'fs';
import { join } from 'path';

export default defineConfig({
  entry: [
    'src/lib/index.ts',
    'src/lib/theme/index.tsx',
    'src/lib/tokens/index.ts',
  ],
  format: ['cjs', 'esm'],
  dts: {
    compilerOptions: {
      incremental: false,
    },
  },
  splitting: false,
  sourcemap: true,
  clean: true,
  external: ['react', 'react-dom'],
  outDir: 'dist',
  // Custom plugin to handle CSS bundling
  esbuildPlugins: [],
  onSuccess: async () => {
    // Bundle CSS files manually
    const distDir = 'dist';

    // Read base.css
    const baseCss = readFileSync('src/lib/styles/base.css', 'utf-8');

    // Read components.css
    const componentsCss = readFileSync('src/lib/styles/components.css', 'utf-8');

    // Create combined styles.css
    const combinedCss = `/* Carbon Copy - Complete Styles */\n/* Generated at ${new Date().toISOString()} */\n\n${baseCss}\n\n${componentsCss}`;

    // Ensure dist directory exists
    mkdirSync(distDir, { recursive: true });

    // Write the CSS files
    writeFileSync(join(distDir, 'styles.css'), combinedCss);
    writeFileSync(join(distDir, 'base.css'), baseCss);

    console.log('CSS files generated successfully!');
  },
});
