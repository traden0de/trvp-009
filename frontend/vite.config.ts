import { fileURLToPath } from 'node:url'
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
    plugins: [react()],
    resolve: { alias: { '@': fileURLToPath(new URL('./src', import.meta.url)) } },
    build: {
        rollupOptions: {
            output: {
                manualChunks: {
                    react: ['react', 'react-dom/client', 'react-router-dom'],
                },
            },
        },
    },
    server: {
        port: 5173,
        strictPort: true,
        proxy: { '/api': process.env.API_PROXY ?? 'http://127.0.0.1:3000' },
    },
})
