import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// https://vitejs.dev/config/
export default defineConfig({
  base: '/',
  plugins: [react()],
  build: {
    outDir: 'dist',
    assetsDir: 'assets',
    sourcemap: false,
    chunkSizeWarningLimit: 1500
  },
  server: {
    port: 5173,
    proxy: {
      '/api': {
        target: 'http://localhost/Portfolie/backend/api',
        changeOrigin: true,
        rewrite: (path) => path.replace(/^\/api/, '')
      },
      '/uploads': {
        target: 'http://localhost/Portfolie/backend/uploads',
        changeOrigin: true,
        rewrite: (path) => path.replace(/^\/uploads/, '')
      },
      '/Portfolie/backend/uploads': {
        target: 'http://localhost/Portfolie/backend/uploads',
        changeOrigin: true,
        rewrite: (path) => path.replace(/^\/Portfolie\/backend\/uploads/, '')
      }
    }
  }
});
