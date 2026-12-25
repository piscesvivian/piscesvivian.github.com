import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';

// 站点发布在 https://piscesvivian.github.io（仓库的 Pages 根），所以 base 保持 '/'。
export default defineConfig({
  site: 'https://piscesvivian.github.io',
  markdown: {
    // 代码块跟着深浅两套主题走，长命令自动折行，手机上不用左右拖。
    shikiConfig: {
      themes: { light: 'github-light', dark: 'github-dark' },
      wrap: true,
    },
  },
  vite: {
    plugins: [tailwindcss()],
  },
});
