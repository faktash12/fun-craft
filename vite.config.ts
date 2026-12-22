import { defineConfig } from 'vite';

export default defineConfig({
  base: './',
  server: {
    port: 5173,
    open: false,
  },
  build: {
    outDir: 'dist',
    assetsDir: 'assets',
    rollupOptions: {
      input: { main: 'index.html', hayPremium: 'src/hayPremium.js' },
      output: {
        entryFileNames: chunk => chunk.name === 'hayPremium' ? 'assets/hay-premium.js' : 'assets/[name]-[hash].js',
      },
    },
    chunkSizeWarningLimit: 1600,
  },
});
