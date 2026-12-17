import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// Le build est écrit directement dans les ressources du serveur Java (servi sur http://localhost:8080/)
export default defineConfig({
  plugins: [react()],
  build: { outDir: '../src/main/resources/web', emptyOutDir: true },
  server: { port: 5173, proxy: { '/api': 'http://localhost:8080' } },
});
