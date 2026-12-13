import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// La ruta base debe coincidir con el nombre del repositorio en GitHub Pages.
export default defineConfig({
  base: '/ugt-fesmc-canarias-2027/',
  plugins: [react()],
  build: { assetsInlineLimit: 0 },
});
