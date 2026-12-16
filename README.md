# 冰淇淋的个人博客网站

基于 [Astro](https://astro.build) + [Fuwari](https://github.com/saicaca/fuwari) 的个人博客，纯静态站点（保留 Fuwari 的 MIT 许可，见 LICENSE）。

这份说明面向博客的主人，介绍如何在本地运行博客，以及如何撰写新文章、修改各类信息。按照目录结构逐一说明，需要修改时查阅对应章节即可。

## 目录

1. [目录结构](#目录结构)
2. [本地运行](#本地运行)
3. [写新文章](#写新文章)
4. [修改站点信息（config.ts）](#修改站点信息configts)
5. [修改关于页、友链页](#修改关于页友链页)
6. [修改项目展示页](#修改项目展示页)
7. [修改图片](#修改图片)
8. [常用修改速查表](#常用修改速查表)
9. [发布到 GitHub](#发布到-github)
10. [部署到服务器](#部署到服务器)

## 目录结构

```
xbb博客/
├── src/
│   ├── config.ts              ← 站点总配置：名称、横幅、导航栏、头像卡片、备案号、评论
│   ├── data/
│   │   └── projects.ts       ← 「项目」页面的数据
│   ├── content/
│   │   ├── posts/            ← 所有文章（.md 文件），写新文章放这里
│   │   └── spec/
│   │       ├── about.md      ← 关于页正文
│   │       └── friends.md    ← 友链页正文
│   ├── assets/images/        ← 头像、二维码、404 插图、横幅图（会参与构建压缩）
│   │   ├── avatar-v2.png
│   │   ├── wechat-qr.png
│   │   ├── 404.jpg
│   │   └── banner/           ← 首页轮播横幅 slide-1 ~ slide-6.jpg
│   ├── pages/                ← 页面入口，一般不用改
│   │   ├── projects.astro    ← 项目页
│   │   ├── 404.astro         ← 404 页
│   │   ├── about.astro / friends.astro / archive.astro
│   │   └── posts/[...slug].astro  ← 文章详情页
│   └── components/            ← 页面组件，一般不用改
│       ├── widget/Profile.astro   ← 左侧头像卡片
│       └── Footer.astro           ← 页脚（版权、备案号）
├── public/
│   ├── favicon/              ← 浏览器标签页上的小图标
│   ├── files/resume.pdf      ← 个人简历 PDF（左侧卡片「个人简历」图标点击后打开）
│   └── images/covers/        ← 文章封面图
├── dist/                     ← 构建产物（运行 pnpm build 后生成，不用手改）
├── astro.config.mjs          ← 域名等构建配置
└── package.json
```

日常最常改的是三个地方：`src/content/posts/`（写文章）、`src/config.ts`（改站点信息）、`src/data/projects.ts`（改项目）。

## 本地运行

需要先安装 Node.js（18 或以上版本）。在项目文件夹打开终端：

```bash
pnpm install        # 第一次运行前安装依赖，只需执行一次
pnpm dev            # 启动本地预览，浏览器打开 http://localhost:4321
```

没有安装 pnpm 时，把命令换成 `npx pnpm@latest dev` 即可。

修改文件后保存，浏览器会自动刷新，不需要重启。

发布前先构建一次，确认没有报错：

```bash
pnpm build          # 生成静态文件到 dist/
```

## 写新文章

### 第 1 步：新建文件

在 `src/content/posts/` 下新建一个 Markdown 文件，文件名就是文章的网址，建议用英文和小横线，例如 `my-new-post.md` 对应网址 `/posts/my-new-post/`。

### 第 2 步：写开头信息

文件最上面用两条 `---` 包住的部分叫 frontmatter，用来填写标题、日期、标签等信息：

```markdown
---
title: 文章标题
published: 2026-12-20
description: 一句话摘要，会显示在首页的文章卡片上
image: /images/covers/my-new-post.jpg
tags: [随笔, 博客]
category: 随笔
draft: false
---

这里是正文。
```

各字段含义：

| 字段 | 必填 | 说明 |
| --- | --- | --- |
| `title` | 是 | 文章标题 |
| `published` | 是 | 发布日期，格式 `年-月-日`。首页按这个日期从新到旧排序 |
| `updated` | 否 | 最近修改日期，填写后文章页会显示 |
| `description` | 建议 | 摘要，显示在首页卡片；不写则自动截取正文开头 |
| `image` | 否 | 封面图，不写则首页卡片不显示封面 |
| `tags` | 否 | 标签数组，用方括号包住，逗号分隔 |
| `category` | 否 | 分类，首页左侧「分类」会自动汇总 |
| `draft` | 否 | `true` 表示草稿，不会显示在网站上；默认 `false` |

### 第 3 步：写正文

`---` 下面就是正文，按普通 Markdown 写即可。常用的写法：

````markdown
## 二级标题

**加粗**、*斜体*、[链接](https://example.com)、`行内代码`

- 列表项
- 列表项

> 引用

```python
print("代码块")
```
````

主题额外支持两种写法：

**提示块**（以 `:::类型[标题]` 开头，以 `:::` 结尾）：

```markdown
:::note[提示]
这是一条提示。
:::

:::warning[注意]
这是一条警告。
:::
```

可用的类型有 `note`、`tip`、`important`、`warning`、`caution`。

**GitHub 仓库卡片**（单独占一行）：

```markdown
::github{repo="xuebingbing1111/KYC_project"}
```

### 第 4 步：加封面图（可选）

1. 准备一张 16:9 的图片（推荐 1280×720 像素，JPG 格式）。
2. 把图片放到 `public/images/covers/` 下，文件名与文章文件名保持一致，例如 `my-new-post.jpg`。
3. 在文章的 frontmatter 里写 `image: /images/covers/my-new-post.jpg`。

### 第 5 步：预览

保存文件后打开 http://localhost:4321，首页顶部会出现新文章。左侧头像卡片的「文章」数量和「最新文章」会自动更新，不需要另外设置。

### 修改或删除文章

- 修改：直接改对应的 `.md` 文件。
- 暂时下线：把 `draft` 改为 `true`。
- 彻底删除：删除 `.md` 文件（封面图可以保留，不影响）。
- 改了内容想让首页显示更新日期：在 frontmatter 里加一行 `updated: 2026-12-21`。

## 修改站点信息（config.ts）

所有站点设置都在 `src/config.ts` 里，文件里每一项都有中文注释。改完保存即可生效。

### 站点名称、副标题

找到 `siteConfig` 里的这两行：

```ts
title: "冰淇淋的个人博客网站",       // 浏览器标签页和导航栏左侧显示的名称
subtitle: "记录学习心得、技术笔记与生活感悟",   // 副标题
```

### 主题色

```ts
themeColor: {
    hue: 215,       // 0-360 的色相值
    fixed: false,   // false 表示网页右上角保留调色按钮
},
```

取值参考：0 红、60 黄、120 绿、200 青、215 天蓝（当前）、250 蓝紫、280 紫、345 粉。

不确定选哪个数时，可以先在网页右上角的调色面板里拖动，看到喜欢的颜色后把数值填到 `hue`。

### 首页轮播横幅

```ts
banner: {
    enable: true,
    slides: [
        "assets/images/banner/slide-1.jpg",
        ...
    ],
    interval: 8000,   // 每隔多少毫秒切换一张，8000 即 8 秒
},
```

- 增减图片：把图片放进 `src/assets/images/banner/`，然后在 `slides` 数组里增删对应的路径。路径相对 `src/` 目录。
- 图片建议裁成 3:1 的比例（例如 1920×640），人物面部放在图片偏上的位置，因为首页横幅下半部分会被内容面板挡住。
- 只想要一张固定横幅：把 `slides` 数组清空成 `[]`，然后设置 `src: "assets/images/banner/slide-1.jpg"`。

### 导航栏

```ts
navBarConfig: {
    links: [
        LinkPreset.Home,       // 主页
        LinkPreset.Archive,    // 归档
        { name: "项目", url: "/projects/" },
        {
            name: "开源项目",
            url: "https://github.com/xuebingbing1111?tab=repositories",
            external: true,
            children: [        // 下拉菜单里的每一项
                { name: "仓库名", desc: "一句话说明", url: "仓库地址" },
            ],
        },
        { name: "友链", url: "/friends/" },
        LinkPreset.About,      // 关于
    ],
},
```

- 新增一个跳转到站内的导航项：在数组里加 `{ name: "显示文字", url: "/页面路径/" }`。
- 新增一个跳转到外部网站的导航项：加 `{ name: "显示文字", url: "https://...", external: true }`。
- 修改「开源项目」下拉：改 `children` 里的每一项，`name` 是仓库名，`desc` 是下面的小字说明。
- 调整顺序或删除：直接调整数组里各项的位置或删除。

### 左侧头像卡片

```ts
profileConfig: {
    avatar: "assets/images/avatar-v2.png",   // 头像图片，相对 src/ 目录
    name: "冰淇淋",                          // 昵称
    status: "大模型应用开发工程师 · 河南 郑州",               // 昵称下方的一行小字，不需要就删掉这一行
    bio: "Python / AI 应用开发 · LLM / Agent / RAG",   // 简介
    links: [ ... ],   // 下方的图标按钮
},
```

图标按钮（`links`）的每一项：

```ts
{
    name: "GitHub",                          // 鼠标悬停时显示的名称
    icon: "fa6-brands:github",               // 图标名，可在 https://icones.js.org 查找
    url: "https://github.com/xuebingbing1111",   // 点击后跳转的地址
},
{
    name: "微信",
    icon: "fa6-brands:weixin",
    url: "#wechat",
    image: "assets/images/wechat-qr.png",    // 有这一项时，点击图标会弹出这张图片而不是跳转
},
```

- 修改邮箱：改 Email 那一项的 `url`，格式为 `mailto:邮箱地址`。
- 增加一个图标：照上面的格式加一项，`icon` 从 [icones.js.org](https://icones.js.org) 复制图标名称。
- 不想要弹出二维码、想改成跳转链接：删掉 `image` 这一行。

### 备案号、评论、访问统计

```ts
icp: { number: "豫ICP备2026022595号-1", url: "https://beian.miit.gov.cn/" },   // 页脚显示的备案号
comments: { enable: true, serverURL: "" },     // 评论（Waline），部署评论服务后填地址
analytics: { enable: false, src: "", websiteId: "" },   // 访问统计（Umami）
```

评论和访问统计需要先在服务器上部署对应服务，部署时会用到这两个配置，现在保持默认即可。

### 域名

域名在 `astro.config.mjs` 里的 `site: "https://xbblovebyl.top/"`，换域名时一并修改。友链页里「我的友链信息」中的地址也要同步修改（见下一节）。

## 修改关于页、友链页

这两个页面的正文都在 `src/content/spec/` 下，用 Markdown 编写，写法和文章完全一样（支持提示块、GitHub 卡片）。

### 关于页 `src/content/spec/about.md`

页面从上到下依次是：

| 内容 | 修改位置 |
| --- | --- |
| 开头自我介绍 | 第一段文字 |
| 基本信息（含求职意向、到岗时间、简历链接） | 「## 基本信息」下的列表，可增删条目 |
| 专业技术栈 | 「## 专业技能」下的提示块 |
| 工作经历 | 「## 工作经历」下的公司和职责描述 |
| 项目时间线 | 「## 项目时间线」下的列表，每条格式 `- **时间**：事件` |
| 项目概要 | 「## 我做过什么」下的列表 |
| 开源项目 | 「## 开源项目」下的 `::github{repo="..."}` 卡片，一行一个 |
| 博客说明、联系方式 | 文末 |

增删一段时，注意标题要以 `##` 开头，标题文字就是页面上显示的小节名。

### 友链页 `src/content/spec/friends.md`

- 「## 友链格式」下代码块里是别人添加你时需要的信息，换域名、换站名后记得同步修改。
- 「## 我的朋友」下目前只有一个提示块。添加朋友时，删掉提示块，按下面格式每一位朋友写一段：

```markdown
### 朋友的名字
- 网站：[网站名称](https://example.com)
- 描述：一句话介绍
- 头像：https://example.com/avatar.png
```

## 修改项目展示页

「项目」页面的内容在 `src/data/projects.ts`，每一对 `{ ... }` 是一个项目，页面上显示的顺序就是数组里的顺序。

单个项目的结构：

```ts
{
    name: "项目名称",                       // 标题
    tagline: "一句话副标题",
    date: "2026.12",                        // 完成时间，只是显示用的文字
    highlights: [                           // 亮点列表，每条显示为一行带对勾的文字
        "第一条亮点",
        "第二条亮点",
    ],
    stack: ["Python", "FastAPI"],           // 技术栈，显示为灰色小标签
    post: "/posts/项目文章的文件名/",        // 对应文章的链接，没有就写 ""
    repo: "https://github.com/...",         // 开源仓库地址，没有就写 ""
    tags: ["Agent"],                        // 左下角的彩色标签
},
```

- 新增项目：复制一个现有的 `{ ... }` 块，粘贴到数组最后（注意上一个块末尾要有逗号 `,`），再改内容。
- 删除项目：删掉对应的 `{ ... }` 块。
- `post` 和 `repo` 留空字符串 `""` 时，页面上对应按钮不显示；`repo` 为空时显示「暂未开源」。

## 修改图片

| 图片 | 文件位置 | 建议尺寸 | 注意事项 |
| --- | --- | --- | --- |
| 头像 | `src/assets/images/avatar-v2.png` | 正方形，512×512 以上 | 换图后建议改文件名（如 `avatar-v3.png`），并同步修改 `config.ts` 里 `avatar` 的路径，否则浏览器可能继续显示旧头像 |
| 微信二维码 | `src/assets/images/wechat-qr.png` | 正方形，560×560 左右 | 直接覆盖同名文件即可 |
| 404 页插图 | `src/assets/images/404.jpg` | 正方形 | 直接覆盖同名文件 |
| 首页横幅 | `src/assets/images/banner/slide-N.jpg` | 3:1，1920×640 | 详见「首页轮播横幅」一节 |
| 文章封面 | `public/images/covers/文章文件名.jpg` | 16:9，1280×720 | 详见「写新文章」第 4 步 |
| 浏览器标签图标 | `public/favicon/` 下 8 个文件 | 由头像裁成 32/128/180/192 像素 | 一般不用改 |

## 常用修改速查表

| 想改什么 | 改哪里 |
| --- | --- |
| 写新文章 | 在 `src/content/posts/` 新建 `.md` 文件 |
| 站点名称、副标题 | `src/config.ts` → `siteConfig.title` / `subtitle` |
| 主题色 | `src/config.ts` → `siteConfig.themeColor.hue` |
| 首页横幅图片、切换间隔 | `src/config.ts` → `siteConfig.banner.slides` / `interval` |
| 导航栏菜单 | `src/config.ts` → `navBarConfig.links` |
| 「开源项目」下拉菜单 | `src/config.ts` → 「开源项目」一项的 `children` |
| 头像 | `src/assets/images/avatar-v2.png`，并在 `src/config.ts` → `profileConfig.avatar` 修改路径 |
| 昵称 | `src/config.ts` → `profileConfig.name` |
| 昵称下方的身份说明 | `src/config.ts` → `profileConfig.status` |
| 简介 | `src/config.ts` → `profileConfig.bio` |
| 邮箱 | `src/config.ts` → `profileConfig.links` 中 Email 一项的 `url` |
| 微信二维码 | `src/assets/images/wechat-qr.png` |
| 个人简历 PDF | 替换 `public/files/resume.pdf`（左侧卡片「个人简历」图标和关于页里的下载链接都会指向它） |
| 求职意向、到岗时间 | `src/content/spec/about.md` 的「## 基本信息」一节 |
| 工作经历 | `src/content/spec/about.md` 的「## 工作经历」一节 |
| 关于页内容、时间线、开源项目卡片 | `src/content/spec/about.md` |
| 友链 | `src/content/spec/friends.md` |
| 项目展示页 | `src/data/projects.ts` |
| 文章封面图 | `public/images/covers/`，并在文章的 `image` 字段填写路径 |
| 页脚版权年份 | `src/components/Footer.astro` |
| 备案号 | `src/config.ts` → `siteConfig.icp` |
| 域名 | `astro.config.mjs` → `site`，以及 `friends.md` 里的友链格式 |
| 评论功能 | `src/config.ts` → `siteConfig.comments` |
| 访问统计 | `src/config.ts` → `siteConfig.analytics` |
| 404 页面文案 | `src/pages/404.astro` |

## 发布到 GitHub（同时自动部署）

本地修改完成后，在项目文件夹打开终端：

```bash
git add -A                                  # 把所有改动加入暂存区
git commit -m "说明这次改了什么"              # 提交
git push origin main                        # 推送到 GitHub，并自动触发服务器更新
```

仓库地址：https://github.com/xuebingbing1111/xbb-blog

推送后不需要再做别的操作，网站会在几分钟内自动更新，详见「部署到服务器」。

## 部署到服务器

网站托管在阿里云轻量服务器（`8.148.12.93`）上，由 Nginx 提供访问。整个更新流程是自动的：

```
本地写文章 → git push 到 GitHub 的 main 分支
          → GitHub 自动构建网站，结果发布到 deploy 分支
          → 服务器每分钟检查 deploy 分支，有更新就同步到网站目录
```

推送后大约 2～4 分钟，访客就能看到新内容。推送后可以在仓库页面的「Actions」标签页查看构建进度。

服务器上的相关文件：

| 位置 | 作用 |
| --- | --- |
| `/var/www/blog/` | 网站文件（Nginx 直接读取的目录），不要手动修改，会被自动同步覆盖 |
| `/opt/blog-deploy/` | GitHub 仓库 `deploy` 分支的本地副本 |
| `/usr/local/bin/blog-deploy.sh` | 同步脚本：拉取 `deploy` 分支，复制到网站目录 |
| `/etc/systemd/system/blog-deploy.timer` | 定时器，每分钟运行一次同步脚本 |
| `/etc/nginx/conf.d/blog.conf` | 本站的 Nginx 配置（端口、404、缓存策略） |

服务器上常用的命令：

```bash
systemctl status blog-deploy.timer     # 查看定时器是否在运行
systemctl start blog-deploy.service    # 立即手动同步一次
journalctl -t blog-deploy -n 20        # 查看最近的同步日志
nginx -t && systemctl reload nginx     # 修改 Nginx 配置后检查并重新加载
```

域名备案通过后的工作：把域名解析到服务器 IP，在 `blog.conf` 中配置 HTTPS 证书，再启用评论（Waline）和访问统计（Umami），这两个服务会用 Docker 部署。
