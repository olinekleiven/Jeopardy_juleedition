import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { viteSingleFile } from 'vite-plugin-singlefile'

// Alt (bilder, lyd, skrifter) bakes inn i én HTML-fil, så spillet kan åpnes med dobbeltklikk uten nett.
export default defineConfig({
  base: './',
  plugins: [react(), viteSingleFile()],
  build: { assetsInlineLimit: 100_000_000, chunkSizeWarningLimit: 20_000 },
})
