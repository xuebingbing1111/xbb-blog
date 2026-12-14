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
- 封面图放在文章同目录下，在 frontmatter 里写 `image: ./cover.jpg`。

## 改站点信息

所有配置都集中在 `src/config.ts`：

| 想改什么 | 改哪里 |
| --- | --- |
| 站点名称、副标题 | `siteConfig.title` / `siteConfig.subtitle` |
| 主题色 | `siteConfig.themeColor.hue`（0-360；可先在网页右上角调色，记下数值再填这里） |
| 首页横幅 | `siteConfig.banner.slides`（轮播图片数组，图片放在 `src/assets/images/banner/`，建议裁成 3:1）、`siteConfig.banner.interval`（切换间隔，毫秒） |
| 头像 | `profileConfig.avatar`，建议用正方形图片 |
| 微信二维码 | 点击微信图标弹出二维码，替换 `src/assets/images/wechat-qr.png` 即可 |
| 昵称、简介 | `profileConfig.name` / `profileConfig.bio` |
| 导航栏 | `navBarConfig.links` |
| 备案号 | `siteConfig.icp` |
| 评论（Waline） | `siteConfig.comments.serverURL` |
| 访问统计（Umami） | `siteConfig.analytics` |
| 页脚版权 | `src/components/Footer.astro` |
| 关于页、友链页 | `src/content/spec/about.md` / `friends.md` |

## 部署

服务器上只需要 Nginx 托管静态文件。执行 `pnpm build` 后，把 `dist/` 里的内容上传到服务器的站点目录即可。
