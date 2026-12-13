import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// https://vite.dev/config/
// pre GitHub Pages (build a preview) bezi stranka na adrese /ux-kovshyk-serhii-prehravac/
// локально npm run dev лишається на / як раніше
export default defineConfig(({ command, isPreview }) => ({
    plugins: [react()],
    base:
        command === 'build' || isPreview ? '/ux-kovshyk-serhii-prehravac/' : '/',
}))
