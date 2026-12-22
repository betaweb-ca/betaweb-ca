import path from 'node:path'
import { defineConfig, loadEnv } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import apiDev from './vite-plugin-api-dev.ts'

export default defineConfig(({ mode }) => {
  // Expose server-only .env variables (e.g. STRIPE_SECRET_KEY, STRIPE_WEBHOOK_SECRET)
  // to /api/* handlers served by vite-plugin-api-dev during `npm run dev`.
  const env = loadEnv(mode, import.meta.dirname, '')
  for (const [key, value] of Object.entries(env)) {
    if (process.env[key] === undefined) process.env[key] = value
  }

  return {
    plugins: [react(), tailwindcss(), apiDev()],
    resolve: {
      alias: {
        '@': path.resolve(import.meta.dirname, './src'),
      },
    },
  }
})
