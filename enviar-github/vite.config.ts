import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'
import { viteSingleFile } from 'vite-plugin-singlefile'

// `npm run build:arquivo` gera um único Aprova.html que abre com dois cliques (modo local).
export default defineConfig(({ mode }) => ({
  plugins: mode === 'arquivo' ? [react(), viteSingleFile()] : [react()],
  build: mode === 'arquivo' ? { outDir: 'dist-arquivo' } : undefined,
}))
