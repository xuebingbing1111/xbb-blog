# 冰淇淋的个人博客网站

基于 [Astro](https://astro.build) + [Fuwari](https://github.com/saicaca/fuwari) 的个人博客，纯静态站点（保留 Fuwari 的 MIT 许可，见 LICENSE）。

## 本地开发

```bash
pnpm install        # 安装依赖
pnpm dev            # 本地预览 http://localhost:4321
pnpm build          # 构建到 dist/
```

没有安装 pnpm 时，可以把命令换成 `npx pnpm@latest dev` 这种写法。

## 写文章

在 `src/content/posts/` 下新建一个 `.md` 文件，文件名就是文章链接（`hello-world.md` → `/posts/hello-world/`）。

```markdown
---
title: 文章标题
published: 2026-12-14
description: 摘要，显示在首页卡片上
tags: [随笔, 博客]
category: 随笔
draft: false
---

正文
```

- `draft: true` 的文章不会显示。
- 封面图有两种写法：放在文章同目录下写 `image: ./cover.jpg`（文章需放在同名文件夹里，如 `hello-world/index.md`）；或把图片放进 `public/images/covers/`，写 `image: /images/covers/hello-world.jpg`。现有的文章都用后一种，封面建议裁成 16:9（1280×720）。
- 正文里可以用提示块：`:::note[标题]` … `:::`，也可以是 `:::warning[标题]`；插入 GitHub 仓库卡片用 `::github{repo="用户名/仓库名"}`。

## 改站点信息

所有配置都集中在 `src/config.ts`：

| 想改什么 | 改哪里 |
| --- | --- |
| 站点名称、副标题 | `siteConfig.title` / `siteConfig.subtitle` |
| 主题色 | `siteConfig.themeColor.hue`（0-360；可先在网页右上角调色，记下数值再填这里） |
| 首页横幅 | `siteConfig.banner.slides`（轮播图片数组，图片放在 `src/assets/images/banner/`，建议裁成 3:1）、`siteConfig.banner.interval`（切换间隔，毫秒） |
| 头像 | `profileConfig.avatar`，建议用正方形图片。换头像后建议改个文件名，否则浏览器可能继续显示旧图 |
| 站点图标 | `siteConfig.favicon`，图片在 `public/favicon/` 下（由头像裁成 32/128/180/192 像素） |
| 404 页面 | `src/pages/404.astro`，插图是 `src/assets/images/404.jpg` |
| 微信二维码 | 点击微信图标弹出二维码，替换 `src/assets/images/wechat-qr.png` 即可 |
| 昵称、身份说明行、简介 | `profileConfig.name` / `profileConfig.status`（昵称下方的小字）/ `profileConfig.bio` |
| 导航栏 | `navBarConfig.links`；带 `children` 的项会显示为下拉菜单（如「开源项目」） |
| 项目展示页 | `src/data/projects.ts`，增删项目改这个数组即可 |
| 备案号 | `siteConfig.icp` |
| 评论（Waline） | `siteConfig.comments.serverURL` |
| 访问统计（Umami） | `siteConfig.analytics` |
| 页脚版权 | `src/components/Footer.astro` |
| 关于页、友链页 | `src/content/spec/about.md` / `friends.md` |

## 部署

服务器上只需要 Nginx 托管静态文件。执行 `pnpm build` 后，把 `dist/` 里的内容上传到服务器的站点目录即可。
