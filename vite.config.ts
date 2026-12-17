import { defineConfig } from 'vitest/config'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

function resolvePagesBase(): string {
  if (process.env.VITE_BASE_PATH) {
    return process.env.VITE_BASE_PATH
  }
  const repo = process.env.GITHUB_REPOSITORY
  if (repo && repo.includes('/')) {
    const repoName = repo.split('/')[1]
    if (repoName) {
      return `/${repoName}/`
    }
  }
  return './'
}

export default defineConfig({
  base: resolvePagesBase(),
  plugins: [react(), tailwindcss()],
  test: {
    environment: 'jsdom',
    setupFiles: './src/test/setup.ts',
    globals: true,
  },
})