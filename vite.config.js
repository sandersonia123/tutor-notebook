import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import path from 'path'

export default defineConfig({
  plugins: [react()],
  resolve: {
    alias: {
      '@': path.resolve(__dirname, './src'),
    },
  },
  // GitHub Pages 部署时改为 /仓库名/，例如 /tutor-notebook/；本地测试用 './'
  base: './',
  build: {
    outDir: 'dist',
    emptyOutDir: true,
  },
})
