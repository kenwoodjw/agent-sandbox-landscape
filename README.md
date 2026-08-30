# Agent Sandbox Landscape

一个面向 AI 基础设施与平台团队的交互式 Agent Sandbox landscape。项目提供两种平铺视图：

- **Grid**：快速浏览全部厂商产品与开源项目；
- **Card**：比较项目简介、技术层级和交付方式。

顶部筛选与详情面板进一步表达：

- 产品位于完整平台、控制面、runtime 还是隔离底座；
- 主要交付方式是本地、自托管、BYOC、托管 SaaS 还是云平台原生；
- 开源项目由厂商维护、商业团队支持、社区治理，还是具有厂商起源但已迁移治理；
- SDK 开源与完整平台开源之间的区别。

数据截至 2026-08-30，每个详情页都提供官方仓库或一手来源。完整研究依据见 [`public/agent-sandbox-landscape-2026-08.md`](public/agent-sandbox-landscape-2026-08.md)。

![Agent Sandbox Landscape Grid](qa-captures/desktop-final.png)

## 本地运行

```bash
npm install
npm run dev
```

## 验证

```bash
npm test
npm run build
```

视觉概念稿保存在 [`design/agent-sandbox-landscape-concept.png`](design/agent-sandbox-landscape-concept.png)，最终桌面与手机截图保存在 `qa-captures/`。
