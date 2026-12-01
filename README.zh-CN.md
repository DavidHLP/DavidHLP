<picture>
  <source media="(prefers-color-scheme: dark)" srcset="https://cdn.jsdelivr.net/gh/DavidHLP/DavidHLP@eca7d4423782a9388019923f56d9e28a0e000632/assets/hero-dark.svg">
  <source media="(prefers-color-scheme: light)" srcset="https://cdn.jsdelivr.net/gh/DavidHLP/DavidHLP@eca7d4423782a9388019923f56d9e28a0e000632/assets/hero-light.svg">
  <img alt="DavidHLP — 工程档案" src="https://cdn.jsdelivr.net/gh/DavidHLP/DavidHLP@eca7d4423782a9388019923f56d9e28a0e000632/assets/hero-light.svg" width="100%">
</picture>

[**RHINE LAB 知识库**](https://davidhlp.github.io/) &nbsp;·&nbsp; [精选项目](#01--精选项目) &nbsp;·&nbsp; [技术笔记](#02--技术笔记) &nbsp;·&nbsp; [**English**](README.md)

> 我是一名 Java 后端开发者，目前在开发 **ResiCache** 和 **UltiCode**。我在博客里记录缓存如何应对并发、系统如何从故障中恢复，以及怎样核验大批量数据变更。

## 01 / 精选项目

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="https://cdn.jsdelivr.net/gh/DavidHLP/DavidHLP@eca7d4423782a9388019923f56d9e28a0e000632/assets/systems-dark.svg">
  <source media="(prefers-color-scheme: light)" srcset="https://cdn.jsdelivr.net/gh/DavidHLP/DavidHLP@eca7d4423782a9388019923f56d9e28a0e000632/assets/systems-light.svg">
  <img alt="精选项目拓扑索引：ResiCache、UltiCode、BossAnalyze" src="https://cdn.jsdelivr.net/gh/DavidHLP/DavidHLP@eca7d4423782a9388019923f56d9e28a0e000632/assets/systems-light.svg" width="100%">
</picture>

### [ResiCache](https://github.com/DavidHLP/ResiCache) &nbsp;·&nbsp; `Spring Cache` `Redis` `Java 21` `Spring Boot 4`

为 Spring Cache 提供 Redis 缓存防护。启用 `sync=true` 时，同一 JVM 内对同一个键的并发未命中可以共享一次回源的结果（需配置分布式锁后端或显式启用单机模式）。当前源码面向 Java 21 和 Spring Boot 4；选择已发布版本前请先核对兼容性。

↳ [并发回源实现](https://github.com/DavidHLP/ResiCache/blob/main/src/main/java/io/github/davidhlp/spring/cache/redis/cache/SyncSupport.java) &nbsp;·&nbsp; [兼容性与边界](https://github.com/DavidHLP/ResiCache/blob/main/COMPATIBILITY.md)

### [UltiCode](https://github.com/DavidHLP/UltiCode) &nbsp;·&nbsp; `v1.0.4` `Java 17` `Redis Streams` `Docker` `Vue 3`

可自托管的在线评测平台，支持刷题和竞赛，由独立判题工作进程在隔离的 Docker 沙箱中执行代码。最新公开发行版为 [v1.0.4](https://github.com/DavidHLP/UltiCode/releases/tag/v1.0.4)。在当前源码中，启用提交服务的 outbox 和 Redis Streams 适配器后，判题任务通过 Redis Streams 投递，失败时重试。

↳ [v1.0.4 发行说明](https://github.com/DavidHLP/UltiCode/releases/tag/v1.0.4) &nbsp;·&nbsp; [Outbox 投递实现](https://github.com/DavidHLP/UltiCode/blob/main/services/submission/src/main/java/com/ulticode/modules/queue/outbox/dispatcher/JudgeOutboxDispatcher.java) &nbsp;·&nbsp; [架构与边界](https://github.com/DavidHLP/UltiCode/blob/main/docs/ARCHITECTURE.md)

### [BossAnalyze](https://github.com/DavidHLP/BossAnalyze) &nbsp;·&nbsp; `Spring Cloud` `Spark` `Vue 3` `TypeScript`

招聘数据分析平台，提供岗位、地区和薪资分布视图。[简历工作区](https://github.com/DavidHLP/BossAnalyze/blob/main/frontend/README.md)支持编辑和查看版本历史。

↳ [代码仓库](https://github.com/DavidHLP/BossAnalyze) &nbsp;·&nbsp; [简历工作区说明](https://github.com/DavidHLP/BossAnalyze/blob/main/frontend/README.md)

<br>

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="https://cdn.jsdelivr.net/gh/DavidHLP/DavidHLP@eca7d4423782a9388019923f56d9e28a0e000632/assets/rule-dark.svg">
  <source media="(prefers-color-scheme: light)" srcset="https://cdn.jsdelivr.net/gh/DavidHLP/DavidHLP@eca7d4423782a9388019923f56d9e28a0e000632/assets/rule-light.svg">
  <img alt="" src="https://cdn.jsdelivr.net/gh/DavidHLP/DavidHLP@eca7d4423782a9388019923f56d9e28a0e000632/assets/rule-light.svg" width="100%">
</picture>

## 02 / 技术笔记

精选自个人双语知识库的可追溯工程笔记。

| 日期 | 笔记 | 关注点 |
| :--- | :--- | :--- |
| <code>2026&#8209;11&#8209;27</code> | [可恢复批量抽取与大表变更](https://davidhlp.github.io/blog/legacy/note/zh-cn/recoverable-batch-extraction/) | 分片、控制批次大小、对账与切换。 |
| <code>2026&#8209;09&#8209;08</code> | [ResiCache 如何合并并发回源请求](https://davidhlp.github.io/blog/legacy/note/zh-cn/resicache-single-flight/) | Future、分布式锁和二次查缓存如何配合。 |
| <code>2026&#8209;09&#8209;08</code> | [UltiCode 的可恢复判题投递](https://davidhlp.github.io/blog/legacy/note/zh-cn/ulticode-outbox-redis-streams/) | 投递重试与 Stream 待确认消息的恢复。 |

[前往 **RHINE LAB** 阅读更多技术笔记 →](https://davidhlp.github.io/)

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="https://cdn.jsdelivr.net/gh/DavidHLP/DavidHLP@eca7d4423782a9388019923f56d9e28a0e000632/assets/rule-dark.svg">
  <source media="(prefers-color-scheme: light)" srcset="https://cdn.jsdelivr.net/gh/DavidHLP/DavidHLP@eca7d4423782a9388019923f56d9e28a0e000632/assets/rule-light.svg">
  <img alt="" src="https://cdn.jsdelivr.net/gh/DavidHLP/DavidHLP@eca7d4423782a9388019923f56d9e28a0e000632/assets/rule-light.svg" width="100%">
</picture>
