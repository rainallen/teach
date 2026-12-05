# teach-note · 学习笔记

把学习过程写明白，讲给下一个想学的人听。

**在线阅读**：<https://rainallen.github.io/teach/>

## 笔记目录

- [Git 从零到多机同步 · 教学实录](docs/git/01-from-zero-to-multi-machine-sync.md)

## 本地开发

```bash
npm install          # 首次安装依赖
npm run docs:dev     # 本地预览 http://localhost:5173/teach/
npm run docs:build   # 构建产物到 docs/.vitepress/dist/
npm run docs:preview # 预览构建产物
```

推送到 `main` 分支后，GitHub Actions 自动发布到 GitHub Pages。

