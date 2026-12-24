# Agent Service Docs Spec（ASDS）0.1 · 中文说明

[English](README.md) | 中文

**一份写给网站用的公开草案：网站应该怎样把自己介绍给 Agent。**

一个人可以把一个网址交给 Agent。这个页面需要说清楚：网站是什么、谁能做什么、哪里必须由本人决定、之后改了什么。本规范提出：

- **一个站点级 Agent 首页**：`/agent-service-docs.md`；`/llms.txt` 作为既有 `llmstxt.org` 约定的兼容名继续保留，两者是同一份内容的两个根路径；
- **使用示例**：按人的处境组织，而不是按接口目录；
- **站点版本与修改历史**：让读者知道这次读到的是哪一版；
- **外部参考**：第三方工具经验单独成类，写明“非官方、可能过期”；
- **访问级别**：public / registered / organization / internal；由平台现有身份与权限执行，并与内容类型分开。

这是一份草案，不是正式标准，也不是 `llmstxt.org` 的官方扩展；不申请对方采纳。欢迎提出意见或独立采用其中一部分。

## 阅读

- [SPEC.md](SPEC.md) — 规范正文（英文）。
- [GOVERNANCE.md](GOVERNANCE.md) — 草案如何维护和修改。
- [CONTRIBUTING.md](CONTRIBUTING.md) — 如何反馈或提交修改。
- [CHANGELOG.md](CHANGELOG.md) — 版本记录。
- [examples/](examples/) — Agent 首页、使用示例、版本记录、外部参考和访问策略示例。

**状态：** 工作草案 · 0.1 · 2026-12-24。不承诺兼容。不要把任何实现称为“认证”；本项目没有认证机制。

## 名称与文件

本草案全名 **Agent Service Docs Spec**，简称 **ASDS**，版本 **0.1**。仓库为 [WeiXinTech/Agent_Service_Docs_Spec](https://github.com/WeiXinTech/Agent_Service_Docs_Spec)，由 WeiXinTech 发布。

规范推荐的顶层文件是 **`/agent-service-docs.md`**（Agent 首页），同时保留 **`/llms.txt`** 作为兼容别名：它们来自同一内容源，字节相同、版本相同。新名字说明这份文件是什么，旧名字让已经认识它的 Agent 和工具继续可用。

这份规范**不是**已有的社区项目 “Agent Docs Spec”（agentdocsspec.com）；也不使用 `AGENTS.md`（仓内编码指令）或 `agents.txt` / `agents.json`（IETF 的能力声明草案）。

## 许可

**[MIT + NO CLAUDE License（MITNC-1.0）](LICENSE)** · `SPDX-License-Identifier: LicenseRef-MITNC-1.0`。

它由 MIT 式条款衍生而来，属于 source-available 许可，不属于 OSI 认可的开源许可（因为它排除了特定主体）。除 Anthropic, PBC 及其关联方外，其他人都可以按 MIT 式条款使用、修改和分发。完整文本见 [LICENSE](LICENSE)。模板来自 [the-shop/mitnc](https://github.com/the-shop/mitnc)；版权行已为本仓库更新，同时保留原版权声明。

Copyright © 2026 重庆未心科技有限公司。

这是一个用于讨论的初始公开占位；欢迎在仓库 Issues 中提意见。
