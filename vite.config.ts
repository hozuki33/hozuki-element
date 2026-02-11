import { fileURLToPath, resolve, URL } from 'node:url'
import { defineConfig } from 'vite'
import VueMacros from 'unplugin-vue-macros/vite' // 关键：正确导入 VueMacros
import vue from '@vitejs/plugin-vue'
import vueJsx from '@vitejs/plugin-vue-jsx'
import vueDevTools from 'vite-plugin-vue-devtools'
import dts from 'vite-plugin-dts'

export default defineConfig({
  plugins: [
    VueMacros({
      plugins: {
        vue: vue(),
        vueJsx: vueJsx(),
      },
    }),
    vueDevTools(),
    dts({
      tsconfigPath: './tsconfig.build.json',
    }),
  ],
  resolve: {
    alias: {
      '@': fileURLToPath(new URL('./src', import.meta.url)),
    },
  },
  build: {
    lib: {
      entry: './src/index.ts',
      name: 'VElement',
      // 关键：按格式生成不同目录
      fileName: (format) => {
        // ES 格式放 es 目录，UMD 放 umd 目录
        if (format === 'es') return 'es/v-element.js'
        if (format === 'umd') return 'umd/v-element.js'
        return 'v-element.js'
      },
      formats: ['es', 'umd'], // 同时打包 ES 和 UMD 两种格式
    },
    rollupOptions: {
      external: ['vue', '@fortawesome/*'],
      output: {
        globals: { vue: 'Vue' },
        exports: 'named',
      },
    },
  },
})
