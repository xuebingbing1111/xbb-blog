// 项目展示页的数据：想增删项目就改这个数组，页面上会自动跟着变化
export type Project = {
	/** 项目名称 */
	name: string;
	/** 一句话副标题 */
	tagline: string;
	/** 完成时间 */
	date: string;
	/** 项目亮点（每条一句话） */
	highlights: string[];
	/** 技术栈 */
	stack: string[];
	/** 对应的复盘文章链接（没有就留空字符串） */
	post?: string;
	/** 开源仓库地址（没有就留空字符串） */
	repo?: string;
	/** 标签 */
	tags: string[];
};

export const projects: Project[] = [
	{
		name: "AI Office Agent 全栈办公智能体",
		tagline: "多子 Agent 协作 + 人工审批的办公助手",
		date: "2026.12",
		highlights: [
			"基于 Deep Agents 的规划器、Subagent 调度和文件系统三层后端搭建，前后端共用的状态与检查点全部自己实现",
			"用 TodoListMiddleware 实现规划与子 Agent 调度，把任务动态委派给数据分析、文档、PDF、PPT、会议审查、研究六个子 Agent",
			"流程覆盖资料搜集、规划、生成 Office 文件、修订修改、人工确认审批的完整闭环",
			"后端 1600+ 行代码，43 项 pytest 测试，22 份设计与复盘文档",
		],
		stack: ["Python 3.12", "Deep Agents 0.7", "LangChain 1.5 / LangGraph 1.2", "FastAPI", "Vue 3 + TypeScript", "SQLite", "SSE", "pytest"],
		post: "/posts/ai-office-agent/",
		tags: ["Agent", "全栈"],
	},
	{
		name: "金融 KYC 智能开户与合规审核系统",
		tagline: "LangGraph 父图 + 3 个子图，支持人工中断与断点恢复",
		date: "2026.11",
		highlights: [
			"基于 LangGraph 设计「父图 + 3 个子图」的多智能体工作流，用 Send 把身份核验、名单筛查、合规审核三个子任务并行处理",
			"通过 Interrupt 和 Command(resume) 实现合规初审、人工审批两级审核员介入，并以 thread_id 作为检查点标识，支持中断后恢复",
			"坚持「大模型不直接下结论」：风险评分与开户结论由规则引擎计算并记录决策，LLM 只负责信息抽取与报告生成",
			"MySQL 与 SQLite 双存储对账，14 张数据表、8 组路由，带故障注入（MOCK_FAIL_MODE）的 pytest 测试",
		],
		stack: ["Python", "LangGraph", "FastAPI", "MySQL", "SQLAlchemy", "Vue 3", "pytest"],
		post: "/posts/kyc-langgraph/",
		repo: "https://github.com/xuebingbing1111/KYC_project",
		tags: ["Agent", "金融合规"],
	},
	{
		name: "AI 个性化学习规划与辅导系统",
		tagline: "带长期记忆的学习规划助手",
		date: "2026.10 – 2026.12",
		highlights: [
			"基于 LangChain 对话生成学习计划、按日拆分任务、长期记忆与冲突消解、RRF 融合检索，支持用户修改计划与日常对话",
			"设计接口层、工具层与向量数据层，共 13 张数据表、40 个接口",
			"编写 152 项 pytest 用例覆盖路由与验收标准，部署完成后作为独立仓库公开",
		],
		stack: ["Python", "FastAPI", "LangChain", "SQLAlchemy", "SQLite", "Chroma", "Tavily", "pytest"],
		post: "/posts/learning-tutor/",
		repo: "https://github.com/xuebingbing1111/ai-personalized-learning-tutor",
		tags: ["Agent", "记忆", "RAG"],
	},
	{
		name: "企业知识库 RAG 问答系统",
		tagline: "混合检索 + 重排 + 评估的完整 RAG 链路",
		date: "2026.10",
		highlights: [
			"纯 Python 实现 RAG 链路：文档切分、向量化、混合检索、融合、重排序、查询改写、短对话与长期记忆",
			"BM25 与向量混合检索后用 RRF 融合，再用 CrossEncoder 重排序",
			"用 Recall@K、MRR、Precision、nDCG 等 6 个指标搭建评估体系，并用四组对照实验量化查询改写与重排序的增益",
		],
		stack: ["Python", "BGE 向量化（Ollama）", "Chroma", "BM25 + jieba", "CrossEncoder 重排"],
		post: "/posts/rag-pipeline/",
		tags: ["RAG", "评估"],
	},
	{
		name: "数据分析 Agent（data-analyst-agent）",
		tagline: "上传 Excel，Agent 自己写代码做分析",
		date: "2026.09 – 2026.11",
		highlights: [
			"实现分阶段、自主、混合、任务驱动、工具驱动五种 Agent 循环，控制权从代码逐步交给 LLM，便于对比",
			"用 EventBuffer 解决 WebSocket 连接时序问题，生成的 Python 代码在子进程中隔离执行并限制超时",
			"结果通过 ECharts、Mermaid、matplotlib 可视化，并生成 Markdown 复盘报告",
		],
		stack: ["Python", "FastAPI", "React 18 + TypeScript", "WebSocket", "Pandas", "ECharts", "matplotlib"],
		post: "/posts/data-analyst-agent/",
		tags: ["Agent", "数据分析"],
	},
	{
		name: "HIS 药品管理系统",
		tagline: "FastAPI + Vue 3 + MySQL 的医院药库业务系统",
		date: "2026.09",
		highlights: [
			"覆盖药品字典、供应商资质、采购入库、批次库存、请领调拨、库存盘点与预警的完整流程，共 21 张数据表",
			"实现 FEFO 近效期优先出库、六类库存预警与采购订单状态机",
			"JWT + 图形验证码 + 6 角色 RBAC 权限控制，以及只增不改的审计日志",
		],
		stack: ["Python", "FastAPI", "SQLAlchemy 2.0", "MySQL", "Vue 3", "Element Plus", "Pinia"],
		post: "/posts/his-drug-system/",
		repo: "https://github.com/xuebingbing1111/HIS_drug_project",
		tags: ["Web 全栈"],
	},
];
