import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';
import path from 'path';

export default defineConfig({
  plugins: [react(), tailwindcss()],
  build: {
    target: "esnext",
    ...(process.env.IQCLOUD_PLATFORM_BUILD === '1' && {
      rollupOptions: {
        input: {
          cloud: path.resolve(__dirname, 'index.html'),
          support: path.resolve(__dirname, 'platform/support.html'),
        },
      },
    }),
  },
  resolve: {
    alias: {
      '@': path.resolve(__dirname, './src')    
    }
  }
});
