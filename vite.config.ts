import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import { defineConfig } from 'vite'

const repositoryName = process.env.GITHUB_REPOSITORY?.split('/')[1] ?? ''
const isUserPagesRepository = repositoryName.endsWith('.github.io')
const pagesBase =
  process.env.GITHUB_ACTIONS === 'true'
    ? isUserPagesRepository
      ? '/'
      : `/${repositoryName}/`
    : '/'

export default defineConfig({
  plugins: [react(), tailwindcss()],
  base: pagesBase,
})
