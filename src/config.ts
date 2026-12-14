import type {
	ExpressiveCodeConfig,
	LicenseConfig,
	NavBarConfig,
	ProfileConfig,
	SiteConfig,
} from "./types/config";
import { LinkPreset } from "./types/config";

// ============================================================
// 站点总配置：名称、副标题、主题色、横幅、评论、统计、备案号都在这里改
// ============================================================
export const siteConfig: SiteConfig = {
	title: "冰淇淋的个人博客网站",
	subtitle: "记录学习心得、技术笔记与生活感悟",
	lang: "zh_CN", // Language code, e.g. 'en', 'zh_CN', 'ja', etc.
	themeColor: {
		hue: 215, // 主题色相 0-360：0 红 / 200 青 / 215 天蓝 / 250 蓝紫 / 345 粉
		fixed: false, // 改为 true 则隐藏右上角的主题色调节器，锁定为上面的 hue
	},
	banner: {
		enable: true,
		src: "assets/images/banner/slide-1.jpg", // 相对 /src 目录；以 / 开头则相对 /public 目录
		// 轮播横幅：按顺序循环淡入淡出。想增减图片就改这个数组，图片放在 src/assets/images/banner/ 下
		slides: [
			"assets/images/banner/slide-1.jpg",
			"assets/images/banner/slide-2.jpg",
			"assets/images/banner/slide-3.jpg",
			"assets/images/banner/slide-4.jpg",
			"assets/images/banner/slide-5.jpg",
			"assets/images/banner/slide-6.jpg",
		],
		interval: 8000, // 每 8 秒切换一张
		position: "center", // Equivalent to object-position, only supports 'top', 'center', 'bottom'. 'center' by default
		credit: {
			enable: false, // 是否显示横幅图片来源说明
			text: "", // Credit text to be displayed
			url: "", // (Optional) URL link to the original artwork or artist's page
		},
	},
	toc: {
		enable: true, // Display the table of contents on the right side of the post
		depth: 2, // Maximum heading depth to show in the table, from 1 to 3
	},
	favicon: [], // 留空则使用 public/favicon 下的默认图标

	// 评论：部署到服务器、启动 Waline 容器后，把 serverURL 改成评论服务地址即可启用
	comments: {
		enable: true,
		serverURL: "",
	},
	// 访问统计：部署 Umami 后填写脚本地址和站点 ID
	analytics: {
		enable: false,
		src: "",
		websiteId: "",
	},
	// 页脚备案信息（国内服务器绑定域名必须展示）
	icp: {
		number: "豫ICP备2026022595号-1",
		url: "https://beian.miit.gov.cn/",
	},
};

export const navBarConfig: NavBarConfig = {
	links: [
		LinkPreset.Home,
		LinkPreset.Archive,
		{
			name: "友链",
			url: "/friends/",
		},
		LinkPreset.About,
		{
			name: "GitHub",
			url: "https://github.com/xuebingbing1111",
			external: true,
		},
	],
};

// 左侧头像卡片
export const profileConfig: ProfileConfig = {
	avatar: "assets/images/avatar.png",
	name: "冰淇淋",
	bio: "Python / AI 应用开发 · LLM / Agent / RAG 学习中",
	links: [
		{
			name: "GitHub",
			icon: "fa6-brands:github",
			url: "https://github.com/xuebingbing1111",
		},
		{
			name: "Email",
			icon: "fa6-regular:envelope",
			url: "mailto:1726754945@qq.com",
		},
		{
			// 点击微信图标会弹出二维码图片；换二维码只需替换 src/assets/images/wechat-qr.png
			name: "微信",
			icon: "fa6-brands:weixin",
			url: "#wechat",
			image: "assets/images/wechat-qr.png",
		},
		{
			name: "RSS",
			icon: "fa6-solid:rss",
			url: "/rss.xml",
		},
	],
};

export const licenseConfig: LicenseConfig = {
	enable: true,
	name: "CC BY-NC-SA 4.0",
	url: "https://creativecommons.org/licenses/by-nc-sa/4.0/",
};

export const expressiveCodeConfig: ExpressiveCodeConfig = {
	// Note: Some styles (such as background color) are being overridden, see the astro.config.mjs file.
	// Please select a dark theme, as this blog theme currently only supports dark background color
	theme: "github-dark",
};
