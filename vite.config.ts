import { defineConfig, type Plugin } from 'vite'
import react from '@vitejs/plugin-react'
import { OG_IMAGE_BASE64 } from './og-image.base64'

// Emits the OG preview image as a real file at /og-image.png in the build
// output (the source PNG is embedded as base64 text in og-image.base64.ts).
function ogImagePlugin(): Plugin {
  return {
    name: 'og-image',
    generateBundle() {
      this.emitFile({
        type: 'asset',
        fileName: 'og-image.png',
        source: Buffer.from(OG_IMAGE_BASE64, 'base64'),
      })
    },
  }
}

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), ogImagePlugin()],
})
