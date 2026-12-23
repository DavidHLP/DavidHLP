<picture>
  <source media="(prefers-color-scheme: dark)" srcset="https://cdn.jsdelivr.net/gh/DavidHLP/DavidHLP@d5fe501a2f12f5d74847dd24b754c4e7adbb93c9/assets/hero-dark.svg">
  <source media="(prefers-color-scheme: light)" srcset="https://cdn.jsdelivr.net/gh/DavidHLP/DavidHLP@d5fe501a2f12f5d74847dd24b754c4e7adbb93c9/assets/hero-light.svg">
  <img alt="DavidHLP — Her Sunflower Smile" src="https://cdn.jsdelivr.net/gh/DavidHLP/DavidHLP@d5fe501a2f12f5d74847dd24b754c4e7adbb93c9/assets/hero-light.svg" width="100%">
</picture>

<p align="center">
  <a href="https://davidhlp.github.io/her-sunflower-smile/"><strong>Her Sunflower Smile</strong></a> &nbsp;·&nbsp;
  <a href="https://davidhlp.github.io/Sites-Themis/">Themis</a> &nbsp;·&nbsp;
  <a href="#02--开源贡献">开源贡献</a> &nbsp;·&nbsp;
  <a href="#03--文章">文章</a> &nbsp;·&nbsp;
  <a href="README.md"><strong>English</strong></a>
</p>

> 在后 AI 时代，写样板代码早不是瓶颈——边界、验证与审美才是。  
> 我给编程助手写规则，向开源项目提补丁，也在博客里写点关于光影和代码的随笔。

<br>

## 01 / 在做的项目

| 项目 | 说明 | 技术栈 |
| :--- | :--- | :--- |
| **[Themis](https://github.com/DavidHLP/Themis)** | 用户级编程助手规则集：约束权限确认、Git 交付流程、主机资源上限与验证证据。（[官网](https://davidhlp.github.io/Sites-Themis/)） | `Python` · `Markdown` |
| **[Her Sunflower Smile](https://github.com/DavidHLP/her-sunflower-smile)** | 中英文个人博客与视觉随笔：基于 Astro 7 静态构建，零 React 运行时，中英文独立排版。（[线上](https://davidhlp.github.io/her-sunflower-smile/)） | `Astro` · `TypeScript` |
| **[deepseek-offpeak](https://github.com/DavidHLP/deepseek-offpeak)** | Omarchy 小插件：本地按 UTC 时间表计算 DeepSeek 峰谷计费状态与倒计时提醒。 | `JavaScript` · `Omarchy` |

<br>

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="https://cdn.jsdelivr.net/gh/DavidHLP/DavidHLP@d5fe501a2f12f5d74847dd24b754c4e7adbb93c9/assets/rule-dark.svg">
  <source media="(prefers-color-scheme: light)" srcset="https://cdn.jsdelivr.net/gh/DavidHLP/DavidHLP@d5fe501a2f12f5d74847dd24b754c4e7adbb93c9/assets/rule-light.svg">
  <img alt="" src="https://cdn.jsdelivr.net/gh/DavidHLP/DavidHLP@d5fe501a2f12f5d74847dd24b754c4e7adbb93c9/assets/rule-light.svg" width="100%">
</picture>

## 02 / 开源贡献

两个外部活跃仓库，共 **31 个已合并 PR** 与 **1 个进行中 PR**：

### [DeusData/codebase-memory-mcp](https://github.com/DeusData/codebase-memory-mcp/pulls?q=is%3Apr+author%3ADavidHLP) &nbsp;·&nbsp; `9 合并` `1 进行中`

本地代码图谱与 MCP 服务。

- [`#3418`](https://github.com/DeusData/codebase-memory-mcp/pull/3418) *（进行中）* — 修复 TypeScript / TSX 泛型标签模板语法解析
- [`#3417`](https://github.com/DeusData/codebase-memory-mcp/pull/3417) — 修复 TSX Hook 调用与 JSX 导入的词法绑定识别
- [`#3339`](https://github.com/DeusData/codebase-memory-mcp/pull/3339) — 修复 Ubuntu 诊断与 Intel macOS CI 测试阻塞
- [`#3333`](https://github.com/DeusData/codebase-memory-mcp/pull/3333) — 修复 Java 嵌套接口按声明类型解析
- [`#3332`](https://github.com/DeusData/codebase-memory-mcp/pull/3332) — 支持 Java 记录模式中的 `final` 绑定语法
- [`#1229`](https://github.com/DeusData/codebase-memory-mcp/pull/1229) — 接入 Oh My Pi (omp) 作为第 44 个客户端

### [ch6vip/novel-sound](https://github.com/ch6vip/novel-sound/pulls?q=is%3Apr+author%3ADavidHLP) &nbsp;·&nbsp; `22 合并`

搭建并打磨实验性 Linux 桌面端（`Flutter` / `Rust`）：

- [`#533`](https://github.com/ch6vip/novel-sound/pull/533) — 修复仅提示词/待处理书籍在导出列表中的展示
- [`#530`](https://github.com/ch6vip/novel-sound/pull/530) / [`#468`](https://github.com/ch6vip/novel-sound/pull/468) — 桌面端退出流程加固，避免关闭窗口后进程残留
- [`#462`](https://github.com/ch6vip/novel-sound/pull/462) / [`#329`](https://github.com/ch6vip/novel-sound/pull/329) — 系统朗读与 MPRIS 曲目标识集成
- [`#332`](https://github.com/ch6vip/novel-sound/pull/332) — 实验性 Arch Linux 安装包与构建 CI
- [`#338`](https://github.com/ch6vip/novel-sound/pull/338) / [`#373`](https://github.com/ch6vip/novel-sound/pull/373) — 密钥库 GObject 符号绑定与代理状态探测修复

<br>

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="https://cdn.jsdelivr.net/gh/DavidHLP/DavidHLP@d5fe501a2f12f5d74847dd24b754c4e7adbb93c9/assets/rule-dark.svg">
  <source media="(prefers-color-scheme: light)" srcset="https://cdn.jsdelivr.net/gh/DavidHLP/DavidHLP@d5fe501a2f12f5d74847dd24b754c4e7adbb93c9/assets/rule-light.svg">
  <img alt="" src="https://cdn.jsdelivr.net/gh/DavidHLP/DavidHLP@d5fe501a2f12f5d74847dd24b754c4e7adbb93c9/assets/rule-light.svg" width="100%">
</picture>

## 03 / 文章

| 日期 | 文章 |
| :--- | :--- |
| `2026-12-21` | [向日葵、美少女与晚霞](https://davidhlp.github.io/her-sunflower-smile/golden-angle/) — *停在十七点四十二分的一幅画：光先落在花瓣上，夜色藏进裙褶里，笑意停在她指尖后面。* |
| `2026-12-17` | [清理 Codex 技能目录的两天](https://davidhlp.github.io/her-sunflower-smile/sunflower/) — *我拿两个真实的 bug 测了三套 AI 技能配置，得分打成平手。后来把 README 里两个 RTK 链接的目标地址对调，九份补丁竟然全放行了。* |

<p align="right">
  <sub>配色取自 <em>Velvet Dusk</em> 与 <a href="https://davidhlp.github.io/her-sunflower-smile/">Her Sunflower Smile</a>。</sub>
</p>
