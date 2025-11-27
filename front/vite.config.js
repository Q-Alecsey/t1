
import { defineConfig } from 'vite'

import react from '@vitejs/plugin-react'
import tailwind from '@tailwindcss/vite'

import {resolve} from 'path'

export default defineConfig({
    plugins: [react(), tailwind()],

    resolve: {
        alias: {
            '@pages': resolve(__dirname, 'src/pages'),
            '@components': resolve(__dirname, 'src/components'),
            '@scss': resolve(__dirname, 'src/utils/scss'),
        },
    },
})
