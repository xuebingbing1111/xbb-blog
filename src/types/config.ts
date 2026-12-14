import type { AUTO_MODE, DARK_MODE, LIGHT_MODE } from "@constants/constants";

export type SiteConfig = {
	title: string;
	subtitle: string;

	lang:
		| "en"
		| "zh_CN"
		| "zh_TW"
		| "ja"
		| "ko"
		| "es"
		| "th"
		| "vi"
		| "tr"
		| "id";

	themeColor: {
		hue: number;
		fixed: boolean;
	};
	banner: {
		enable: boolean;
		/** 单张横幅图（slides 为空时使用） */
		src: string;
		/** 轮播横幅：多张图片依次淡入淡出，非空时优先于 src */
		slides?: string[];
		/** 轮播切换间隔，毫秒 */
		interval?: number;
		position?: "top" | "center" | "bottom";
		credit: {
			enable: boolean;
			text: string;
			url?: string;
		};
	};
	toc: {
		enable: boolean;
		depth: 1 | 2 | 3;
	};

	favicon: Favicon[];

	/** 文章评论区（Waline） */
	comments: {
		enable: boolean;
		/** Waline 服务端地址，留空则不渲染评论区 */
		serverURL: string;
	};
	/** 访问统计（Umami） */
	analytics: {
		enable: boolean;
		/** Umami 统计脚本地址 */
		src: string;
		websiteId: string;
	};
	/** 页脚 ICP 备案信息 */
	icp?: {
		number: string;
		url?: string;
	};
};

export type Favicon = {
	src: string;
	theme?: "light" | "dark";
	sizes?: string;
};

export enum LinkPreset {
	Home = 0,
	Archive = 1,
	About = 2,
}

export type NavBarLink = {
	name: string;
	url: string;
	external?: boolean;
	/** 下拉子菜单（桌面端鼠标悬停展开；移动端菜单里只显示主链接） */
	children?: {
		name: string;
		url: string;
		/** 显示在名称下方的灰色小字说明 */
		desc?: string;
	}[];
};

export type NavBarConfig = {
	links: (NavBarLink | LinkPreset)[];
};

export type ProfileConfig = {
	avatar?: string;
	name: string;
	/** 昵称下方的一行身份说明，例如「学生 · 河南 郑州」 */
	status?: string;
	bio?: string;
	links: {
		name: string;
		url: string;
		icon: string;
		/** 填写后点击图标会弹出这张图片（例如微信二维码），而不是跳转链接 */
		image?: string;
	}[];
};

export type LicenseConfig = {
	enable: boolean;
	name: string;
	url: string;
};

export type LIGHT_DARK_MODE =
	| typeof LIGHT_MODE
	| typeof DARK_MODE
	| typeof AUTO_MODE;

export type BlogPostData = {
	body: string;
	title: string;
	published: Date;
	description: string;
	tags: string[];
	draft?: boolean;
	image?: string;
	category?: string;
	prevTitle?: string;
	prevSlug?: string;
	nextTitle?: string;
	nextSlug?: string;
};

export type ExpressiveCodeConfig = {
	theme: string;
};
