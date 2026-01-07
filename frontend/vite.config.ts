import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { VitePWA } from 'vite-plugin-pwa'

// https://vite.dev/config/
export default defineConfig({
  plugins: [
    react(),
    VitePWA({
      registerType: 'autoUpdate',
      includeAssets: ['vite.svg', 'src/assets/logo.svg', 'src/assets/watermark.svg'],
      manifest: {
        name: 'Ilê Axé Babá Obá Igbô',
        short_name: 'Ilê Axé',
        description: 'Gestão administrativa, financeira e ritualística do terreiro',
        start_url: '/',
        display: 'standalone',
        background_color: '#f6f3e7',
        theme_color: '#0f3f2f',
        icons: [
          {
            src: 'vite.svg',
            sizes: '192x192',
            type: 'image/svg+xml'
          },
          {
            src: 'src/assets/logo.svg',
            sizes: '512x512',
            type: 'image/svg+xml',
            purpose: 'any maskable'
          }
        ]
        ,
        shortcuts: [
          {
            name: 'Dashboard',
            url: '/',
            icons: [{ src: 'src/assets/logo.svg', sizes: '96x96', type: 'image/svg+xml' }]
          },
          {
            name: 'Ebó por voz',
            url: '/ebo',
            icons: [{ src: 'src/assets/logo.svg', sizes: '96x96', type: 'image/svg+xml' }]
          },
          {
            name: 'Mensalidades',
            url: '/mensalidades',
            icons: [{ src: 'src/assets/logo.svg', sizes: '96x96', type: 'image/svg+xml' }]
          },
          {
            name: 'Campanhas',
            url: '/campanhas',
            icons: [{ src: 'src/assets/logo.svg', sizes: '96x96', type: 'image/svg+xml' }]
          }
        ]
      }
    })
  ]
})
