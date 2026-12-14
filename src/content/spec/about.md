## 你好，我是冰淇淋 🍦

一名在读的数据科学与大数据技术专业学生，正在往 **Python / AI 应用开发**（LLM · Agent · RAG 方向）走。这个博客用来记录我学习路上的心得、项目复盘和生活琐事，方便自己回看，也希望能帮到同样在学习的人。

## 基本信息

- **昵称**：冰淇淋
- **学校 / 专业**：郑州科技学院 · 数据科学与大数据技术（本科，2027 届）
- **方向**：Python 后端、大模型应用开发
- **意向城市**：杭州 / 郑州

## 我在学什么

:::note[技术栈]
- **LLM 应用开发**：OpenAI 兼容接口（DeepSeek / GLM / Qwen / Kimi 等）、Prompt 工程、Function / Tool Calling、流式输出与多轮上下文管理
- **Agent 框架与编排**：Deep Agents、LangGraph（StateGraph / Send 并行 / Interrupt 人工介入 / Checkpoint）、AgentScope、LangChain LCEL、LlamaIndex
- **工具与 Skill**：MCP Server / Client、Skill 机制（SKILL.md + YAML 语义路由）、工具发现与白名单校验、Agent 运行护栏
- **RAG 与记忆**：文档切分、BGE 向量化、BM25 + 向量混合检索、RRF 融合、CrossEncoder 重排，以及 recall@k / MRR / nDCG 等检索评估
- **工程能力**：FastAPI、Pydantic v2、SQLAlchemy、pytest、Git、Docker；前端会一点 Vue 3 / React 和 ECharts
:::
## 学习时间线

- **2023 年**：进入郑州科技学院，读数据科学与大数据技术专业
- **2026 年 5 月**：写出第一批开源的小工具（代码审查 Agent、开发者工具箱）
- **2026 年 9 月**：完成医院药品管理系统，第一次完整地设计 21 张数据表的业务系统
- **2026 年 10 月**：搭建企业知识库 RAG 问答系统，用 6 个指标评估检索效果
- **2026 年 10 月 – 12 月**：开发 AI 个性化学习规划与辅导系统，第一次先写需求文档再写代码
- **2026 年 11 月**：完成金融 KYC 智能开户与合规审核系统，把 LangGraph 的并行和人工中断用了一遍
- **2026 年 12 月**：完成 AI Office Agent 全栈办公智能体，并把这个博客搭起来

## 我做过什么

完整的介绍在 [项目](/projects/) 页面，这里只列一个概要：

- **AI Office Agent 全栈办公智能体**：基于 Deep Agents + LangGraph + FastAPI + Vue 3，支持规划、子 Agent 委派、人工审批和 Office 文件生成
- **金融 KYC 智能开户与合规审核系统**：LangGraph 父图 + 子图工作流，Send 并行、两级人工中断审批、检查点恢复
- **AI 个性化学习规划与辅导系统**：自然语言生成学习计划、按日拆任务、长期记忆与冲突消解
- **企业知识库 RAG 问答系统**：混合检索 + 重排 + 评估体系的完整 RAG 链路
- **数据分析 Agent**：上传表格，Agent 自己写代码做分析，五种 Agent 循环模式对比
- **HIS 药品管理系统**：FastAPI + Vue 3 + MySQL 的传统前后端项目

每个项目的复盘文章都在博客里，欢迎翻看。

## 开源项目

下面这些仓库都是公开的，可以直接看代码：

::github{repo="xuebingbing1111/ai-personalized-learning-tutor"}
::github{repo="xuebingbing1111/KYC_project"}
::github{repo="xuebingbing1111/HIS_drug_project"}
::github{repo="xuebingbing1111/code-review-agent"}
::github{repo="xuebingbing1111/DevToolbox-AI"}

本博客自己的源码在 [xbb-blog](https://github.com/xuebingbing1111/xbb-blog)，也欢迎参考。

## 关于这个博客

博客使用 [Astro](https://astro.build) 和 [Fuwari](https://github.com/saicaca/fuwari) 主题搭建，托管在我自己的阿里云轻量服务器上。你看到的横幅和头像是从我喜欢的壁纸里裁剪出来的。

## 联系我

- GitHub：[@xuebingbing1111](https://github.com/xuebingbing1111)
- 邮箱：1726754945@qq.com

如果文章对你有帮助，或者发现哪里写错了，欢迎在评论区留言。
