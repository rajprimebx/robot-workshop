import tailwindcss from '@tailwindcss/vite'
import react from '@vitejs/plugin-react'
import { defineConfig } from 'vitest/config'
import { availableAssetsPlugin } from './availableAssetsPlugin.ts'

export default defineConfig({
  base: './',
  plugins: [react(), tailwindcss(), availableAssetsPlugin()],
  server: { fs: { allow: ['..'] } },
  test: {
    environment: 'node',
    include: ['src/**/*.test.ts', '../shared/**/*.test.ts'],
  },
})
