# Agent Service Docs Spec（ASDS）0.2 草案 · 中文说明

[English](README.md) | 中文

**ASDS 0.2 是 WeiXinTech 独立发布的公开规范，说明网站应以什么形态向 Agent 提供公开文档。它是 [llms.txt v2.1](https://llmstxt.org/) 的兼容扩展：符合 ASDS 0.2 的站点根 `/llms.txt`，也符合 llms.txt v2.1。ASDS 不是 llmstxt.org 的官方标准或官方扩展，也未获其背书。**

[规范正文](SPEC.md) · [完整差异](DIFFERENCES.md) · [0.1 迁移](MIGRATION.md) · [治理](GOVERNANCE.md) · [变更记录](CHANGELOG.md) · [示例](examples/site/llms.txt) · [代码仓库](https://github.com/WeiXinTech/Agent_Service_Docs_Spec)

## 与 llms.txt v2.1 的差异（2 分钟版）

llms.txt v2.1 是基线。ASDS 保留它的格式，把其中一部分建议收紧为要求，并补充针对网站其他部分的要求。ASDS 不改变 llms.txt 的语法，也不设定“冲突时以谁为准”的规则。**收紧**是把 v2.1 已有建议变成必须；**新增**在 v2.1 中没有对应要求。

| 类型 | 范围 | 差异 |
|---|---|---|
| **沿用** | 文件、格式、顺序 | H1 → 引用块 → 可选 `Base URL:` → 详情区 → H2 文件列表，列表项为 `[name](url)` 链接。相对 URL 相对 Base URL 或文件自身 URL 解析。均沿用 llms.txt v2.1，见 [SPEC.md §3.3](SPEC.md#33-inherited-from-llmstxt-v21-not-asds-additions)。 |
| **沿用** | 发现机制 | `rel="describedby"` 与 `rel="alternate" type="text/markdown"`，可以 HTML `<link>` 或 HTTP `Link:` 头提供；HTML 旁提供 Markdown 版本。机制来自 v2.1。 |
| **收紧** | 入口 | 站点级入口只有站点根 `/llms.txt`。0.1 入口退出主入口；可保留 301/308 跳转。不再要求双入口同字节。（ASDS-01） |
| **收紧** | 链接目标 | H2 文件列表中的每个链接必须指向 Agent 可读的 Markdown 文档；HTML 是可选的人类阅读层。（ASDS-05） |
| **收紧** | HTML 发现 | 有 HTML 视图时，必须用 `describedby` 指向站点根首页，并用 `alternate` 指向自己的 Markdown 视图。（ASDS-06） |
| **新增** | 首页 | HTTPS 与 UTF-8 Markdown；`Base URL:` 之后、第一个 H2 之前的四行版本块（`Site version`、`Updated`、`Changelog`、`Spec`）；写清是什么、谁做什么、2–4 个起步入口；不得宣称未来能力或内部计划。（ASDS-02–04） |
| **新增** | 统一版本 | `siteVersion` 采用 `YYYY.MM.DD.N`；时间采用带时区的 RFC 3339；每个当前公开页面及 HTML/Markdown/JSON/Atom 视图显示同一个 siteVersion；可选 `docRevision` 内容哈希。（ASDS-07–09、13） |
| **新增** | 发布记录 | 单一 release ledger，渲染为 Markdown 变更记录和 `release-v2` JSON；若发布 HTML/Atom，也必须由同一账本产生。记录只追加，更正追加新条目；保留 0.1 的 `2026.12.1` 作为历史。（ASDS-10–12） |
| **新增** | 文档内容 | 使用示例：14 个字段、标明执行者、人的决定、成功证据、失败恢复、复核日期。外部参考：标签、带日期的字段、生命周期、`reviewAfter`。内容类型与访问级别；非公开内容由服务端执行访问检查。（ASDS-14–17） |
| **新增** | 运维 | `ETag` / `If-None-Match` 与缓存规则；公开维护负责人和反馈路径；旧链接退休后仍可达或跳转到替代页。（ASDS-18–19） |
| **新增** | 合规定义 | 符合性自我声明，写明 siteVersion 与日期；不宣称“认证”或官方背书。（ASDS-20） |

逐条对照见 [DIFFERENCES.md](DIFFERENCES.md)，完整规则见 [SPEC.md](SPEC.md)。

## 阅读

- **[SPEC.md](SPEC.md)** — 完整规范正文，英文，可独立阅读：定义与规范性用语、范围与非目标、与 llms.txt v2.1 的关系、层级与权威、首页、版本与变更记录、使用示例、外部参考、内容类型与访问级别、发现/缓存/维护、自检清单、规范版本管理。
- [DIFFERENCES.md](DIFFERENCES.md) — 相对 llms.txt v2.1 的完整差异。
- [MIGRATION.md](MIGRATION.md) — 0.1 实现需要改什么。
- [GOVERNANCE.md](GOVERNANCE.md) — 谁来决定、提案如何成为一个版本、兼容承诺的边界。
- [CONTRIBUTING.md](CONTRIBUTING.md) — 怎样报告问题或提交修改。
- [CHANGELOG.md](CHANGELOG.md) — 0.2 的变更与保留的 0.1 记录。
- [examples/](examples/README.md) — 一个微型站点：`/llms.txt` 首页、三个使用示例、Markdown 视图、发布记录和外部参考。
- [schemas/release-v2.schema.json](schemas/release-v2.schema.json) — 发布记录的 JSON Schema。

## 示例与自检

示例站点从 [`examples/site/llms.txt`](examples/site/llms.txt) 开始，站内相对链接都能在示例目录内解析。在仓库根目录运行：

```sh
node scripts/check-examples.mjs
```

脚本只依赖 Node.js 20+ 和标准库。它检查示例是否遵循 llms.txt 的顺序和 ASDS 新增要求、各页面与视图的 siteVersion 是否一致、发布记录字段与顺序、相对 Markdown 链接，以及示例中是否还残留已退出的 0.1 入口。它只检查本仓库示例，不是对真实站点的完整校验器，也不是认证工具。CI 通过 [`.github/workflows/check-examples.yml`](.github/workflows/check-examples.yml) 运行同一命令。

## 状态、独立性与符合性

- **0.2 草案**，2026 年 12 月 25 日。1.0 之前的版本可能变化，草案没有长期兼容承诺。
- ASDS 由 WeiXinTech 独立发布。它不是 llmstxt.org 的官方标准或官方扩展，也未获其认可或背书。
- 符合性由站点自我声明，没有认证机构。声明必须写明所依据的 ASDS 版本、检查的 siteVersion 和日期；不得写“认证”“批准”或“官方”。
- 0.1 已被取代，其文本保留在仓库历史和 [CHANGELOG.md](CHANGELOG.md) 中。0.1 入口不是 0.2 的入口；旧名称、跳转和迁移方法见 [MIGRATION.md](MIGRATION.md)。

## 名称

ASDS 是 **Agent Service Docs Spec** 的缩写，当前版本为 0.2，发布者是 WeiXinTech。它不是已有的社区项目 “Agent Docs Spec”（agentdocsspec.com），也不使用 `AGENTS.md`（仓库内的编码指令）或 `agents.txt` / `agents.json`（IETF 的能力声明草案）。

## 许可

规范正文与文档采用 **[知识共享署名 4.0 国际许可协议（CC BY 4.0）](LICENSE)**（`CC-BY-4.0`）。代码、示例文件、脚本和 JSON Schema —— `examples/`、`scripts/` 与 `schemas/` —— 采用 **[Apache License 2.0](LICENSE-CODE)**（`Apache-2.0`）。署名信息见 [NOTICE](NOTICE)。

0.1 版本曾采用 MIT + NO CLAUDE License（MITNC-1.0，`LicenseRef-MITNC-1.0`）。它不是 OSI 认可的开源许可，只适用于 0.1，不适用于 0.2。其原文保留在 [licenses/MITNC-1.0.txt](licenses/MITNC-1.0.txt) 供历史查阅。

Copyright © 2026 重庆未心科技有限公司（WeiXinTech）。

欢迎在仓库 Issues 和 Pull Request 中反馈实现经验、问题与提案；参与方式见 [CONTRIBUTING.md](CONTRIBUTING.md)。
