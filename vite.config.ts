// vite.config.ts

import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { defineConfig } from 'vite';

const __dirname = dirname(fileURLToPath(import.meta.url));
console.log(__dirname);

const serverOrPreviewConfig = {
  // open: true,
  open: './calligraphyOuter.htm',
  host: '0.0.0.0',
  port: 55555,
};

// https://vite.dev/config/
export default defineConfig({
  preview: serverOrPreviewConfig,
  server: serverOrPreviewConfig,
  build: {
    rollupOptions: {
      input: {
        index: resolve(__dirname, './calligraphyOuter.html'),
        calligraphy: resolve(__dirname, './calligraphy.html'),
      },
    },
  },
});
