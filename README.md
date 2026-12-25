# piscesvivian.github.io

个人站点：写自己做的桌面软件，和跑在自己机器上的 AI 工作流。

线上地址 <https://piscesvivian.github.io/>

## 技术栈

- [Astro 5](https://astro.build/) 纯静态生成，没有数据库、没有后端
- [Tailwind CSS 4](https://tailwindcss.com/) 写样式，深浅两套主题变量
- 字体全部用系统字体栈，不引外链字体，国内打开不用等
- 部署走 GitHub Actions → GitHub Pages（`.github/workflows/deploy.yml`）

## 本地开发

```bash
npm install
npm run dev        # http://localhost:4321
npm run build      # 产物在 dist/
npm run preview    # 预览构建结果
```

## 目录

```
src/
  layouts/Base.astro     外壳：导航、主题切换、页脚
  layouts/Post.astro     文章版式，带自动目录
  pages/index.astro      首页：项目、写作、关于
  pages/404.astro
  pages/rss.xml.ts       RSS
  pages/writing/*.md     文章
  styles/global.css      主题变量与自写组件类
public/                  静态资源（favicon、图片、robots.txt）
```

## 加一篇文章

在 `src/pages/writing/` 下新建 `.md`，frontmatter 写 `layout`、`title`、`description`、`date` 四项，
然后在 `src/pages/index.astro` 的写作列表里加一条。文章里的一/二级小节会自动生成目录。

## 许可

站点代码 MIT；文章与图片版权归作者。
