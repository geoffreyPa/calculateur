import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import path from 'path';

export default defineConfig({
  plugins: [react()],
  resolve: {
    alias: {
      '@velocalc/types': path.resolve(__dirname, '../../packages/types/src/index.ts'),
      '@velocalc/calculator-engine': path.resolve(
        __dirname,
        '../../packages/calculator-engine/src/index.ts',
      ),
    },
  },
  server: {
    port: 3000,
    proxy: {
      '/api': {
        target: 'http://localhost:3001',
        changeOrigin: true,
      },
    },
  },
});
