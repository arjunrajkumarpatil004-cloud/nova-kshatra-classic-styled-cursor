import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
  server: {
    // Forward /api calls to the assistant server (npm run server).
    proxy: { '/api': 'http://localhost:8787' },
  },
});
