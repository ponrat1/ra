import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

// The preview proxy forwards requests with the sandbox host name, which changes
// whenever the sandbox is recreated, so allow the whole wildcard domain.
const allowedHosts = []
if (process.env.BASE44_PREVIEW_MODE === '1' && process.env.BASE44_SANDBOX_HOST_DOMAIN) {
  allowedHosts.push(`.${process.env.BASE44_SANDBOX_HOST_DOMAIN}`)
}

export default defineConfig({
  plugins: [react(), tailwindcss()],
  server: {
    host: '0.0.0.0',
    port: 3000,
    strictPort: true,
    allowedHosts,
    // Bind mounts inside the sandbox do not always emit native fs events.
    watch: process.env.BASE44_PREVIEW_MODE === '1' ? { usePolling: true, interval: 300 } : undefined,
    // Single origin: the browser only ever talks to the Vite dev server.
    proxy: {
      '/api': { target: 'http://api:4000', changeOrigin: true },
    },
  },
})
