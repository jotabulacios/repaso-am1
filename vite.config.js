import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { viteSingleFile } from 'vite-plugin-singlefile'

// `npm run build`        -> build normal para Vercel (carpeta dist/)
// `npm run build:single` -> un solo HTML autocontenido (dist-single/), útil para compartir o previsualizar
export default defineConfig(({ mode }) => ({
  plugins: mode === 'single' ? [react(), viteSingleFile()] : [react()],
  build: mode === 'single'
    ? { outDir: 'dist-single', assetsInlineLimit: 100000000, cssCodeSplit: false }
    : { outDir: 'dist' },
}))
