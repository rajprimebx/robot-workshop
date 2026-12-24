import tailwindcss from '@tailwindcss/vite'
import react from '@vitejs/plugin-react'
import { defineConfig } from 'vitest/config'
import { availableAssetsPlugin } from './availableAssetsPlugin.ts'

export default defineConfig({
  base: './',
  plugins: [react(), tailwindcss(), availableAssetsPlugin()],
  server: { fs: { allow: ['..'] } },
  test: {
    environment: 'jsdom',
    globals: true,
    setupFiles: './src/test/setup.ts',
    include: ['src/**/*.test.ts', 'src/**/*.test.tsx', '../shared/**/*.test.ts'],
  },
})
