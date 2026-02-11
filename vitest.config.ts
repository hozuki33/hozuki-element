import { defineConfig, mergeConfig } from 'vitest/config'
import viteConfig from './vite.config'
import Vue from '@vitejs/plugin-vue'

export default mergeConfig(
  viteConfig,
  defineConfig({
    test: {
      globals: true,
      environment: 'jsdom',
    },
  }),
)
