import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// Host allow-list for the preview proxy comes from
// __VITE_ADDITIONAL_SERVER_ALLOWED_HOSTS (set by the sandbox), so no
// host configuration is hardcoded here.
export default defineConfig({
  plugins: [react()],
  server: {
    host: '0.0.0.0',
    port: 5173,
    strictPort: true,
  },
})
