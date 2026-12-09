import react from '@vitejs/plugin-react'
import { defineConfig, type UserConfig } from 'vite'
import { viteSingleFile } from 'vite-plugin-singlefile'

// Modos de build:
//   npm run build           -> dist/ (Vercel)
//   npm run build:pages     -> docs/ (GitHub Pages: caminhos relativos e rotas por hash)
//   npm run build:arquivo   -> dist-arquivo/index.html, um arquivo único que abre com dois cliques
export default defineConfig(({ mode }): UserConfig => {
  if (mode === 'arquivo') return { plugins: [react(), viteSingleFile()], build: { outDir: 'dist-arquivo' } }
  if (mode === 'pages') return { plugins: [react()], base: './', build: { outDir: 'docs', emptyOutDir: true } }
  return { plugins: [react()] }
})
