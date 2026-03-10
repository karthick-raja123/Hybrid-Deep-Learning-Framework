import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  server: {
    port: 5173,
    // ── DEV PROXY ────────────────────────────────────────────────────
    // Routes all /api/* requests to the FastAPI backend on port 8000.
    // This makes the frontend behave as if both servers are ONE app.
    // In production, Vercel/Netlify rewrites handle this instead.
    proxy: {
      '/api': {
        target: 'http://localhost:8000',
        changeOrigin: true,
        rewrite: (path) => path.replace(/^\/api/, ''),
        // Show proxy errors clearly in the console
        configure: (proxy) => {
          proxy.on('error', (err) => {
            console.log('[Vite Proxy Error]', err.message);
          });
        },
      },
    },
  },
})
