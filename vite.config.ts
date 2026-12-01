import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

const productionCsp = "default-src 'self'; base-uri 'self'; object-src 'none'; form-action 'self'; script-src 'self' https://plausible.io; style-src 'self'; style-src-attr 'unsafe-inline'; img-src 'self' data:; font-src 'self' data:; connect-src 'self' https://plausible.io; frame-src https://www.google.com; manifest-src 'self'; worker-src 'self'; upgrade-insecure-requests"

// https://vite.dev/config/
export default defineConfig({
  base: '/React/websiapreact/',
  build: {
    sourcemap: false,
  },
  plugins: [
    {
      name: 'production-content-security-policy',
      apply: 'build',
      transformIndexHtml() {
        return [{
          tag: 'meta',
          attrs: {
            'http-equiv': 'Content-Security-Policy',
            content: productionCsp,
          },
          injectTo: 'head-prepend',
        }]
      },
    },
    react(),
    tailwindcss(),
  ],
  // El servidor de Vite es solo para desarrollo y no debe exponerse a la red.
  server: {
    host: '127.0.0.1',
    strictPort: true,
  },
  preview: {
    host: '127.0.0.1',
    strictPort: true,
  },
})
