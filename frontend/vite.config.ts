import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tsconfigPaths from 'vite-tsconfig-paths'
import tailwindcss from '@tailwindcss/vite'
import svgr from 'vite-plugin-svgr'
import path from 'path'

export default defineConfig({
    plugins: [react(), tsconfigPaths(), svgr(), tailwindcss()],
    server: {
        port: 3000,
    },

    resolve: {
        alias: {
            '~components': path.resolve(__dirname, 'src/components'),
            '~api': path.resolve(__dirname, 'src/api'),
            '~pages': path.resolve(__dirname, 'src/pages'),
            '~store': path.resolve(__dirname, 'src/store'),
            '~types': path.resolve(__dirname, 'src/types'),
            '~utils': path.resolve(__dirname, 'src/utils'),
            '~constants': path.resolve(__dirname, 'src/constants'),
        },
    },
})
