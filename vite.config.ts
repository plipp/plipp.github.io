import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'

// Repo named plipp.github.io => served from "/" (no base needed)
export default defineConfig({ plugins: [vue()] })
