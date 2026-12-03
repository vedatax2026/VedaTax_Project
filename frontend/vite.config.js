import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// In dev, /api calls are proxied to the ASP.NET Core API (see backend launchSettings.json).
export default defineConfig({
  plugins: [react()],
  envPrefix: ['VITE_', 'API_BASE_URL'],
  server: {
    port: 5173,
    proxy: {
      '/api': { target: 'http://localhost:5080', changeOrigin: true },
    },
  },
});
