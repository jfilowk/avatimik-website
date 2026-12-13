import { defineConfig } from 'astro/config'

export default defineConfig({
  devToolbar: { enabled: false },
  site: 'https://avatimik.com',
  build: { format: 'file' },
})
