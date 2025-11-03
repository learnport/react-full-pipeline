import react from '@vitejs/plugin-react';
import * as path from 'node:path';
import { defineConfig as viteDefine } from 'vite';
import { defineConfig as vitestDefine } from 'vitest/config';

const viteConfig = viteDefine({
  plugins: [react()],
  resolve: { alias: { '@': path.resolve(__dirname, './src') } },
});

const vitestConfig = vitestDefine({
  test: {
    globals: true,
    environment: 'happy-dom',
    setupFiles: './src/setup-tests.ts',
  },
});

export default { ...viteConfig, ...vitestConfig };
