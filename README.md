<picture>
  <source media="(prefers-color-scheme: dark)" srcset="https://cdn.jsdelivr.net/gh/DavidHLP/DavidHLP@eca7d4423782a9388019923f56d9e28a0e000632/assets/hero-dark.svg">
  <source media="(prefers-color-scheme: light)" srcset="https://cdn.jsdelivr.net/gh/DavidHLP/DavidHLP@eca7d4423782a9388019923f56d9e28a0e000632/assets/hero-light.svg">
  <img alt="DavidHLP — Engineering Archive" src="https://cdn.jsdelivr.net/gh/DavidHLP/DavidHLP@eca7d4423782a9388019923f56d9e28a0e000632/assets/hero-light.svg" width="100%">
</picture>

[**RHINE LAB Archive**](https://davidhlp.github.io/) &nbsp;·&nbsp; [Projects](#01--selected-projects) &nbsp;·&nbsp; [Notes](#02--engineering-notes) &nbsp;·&nbsp; [**简体中文**](README.zh-CN.md)

> I’m a Java backend developer building **ResiCache** and **UltiCode**. I write about how caches behave under load, how systems recover from failures, and how to verify large data changes.

## 01 / Selected Projects

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="https://cdn.jsdelivr.net/gh/DavidHLP/DavidHLP@eca7d4423782a9388019923f56d9e28a0e000632/assets/systems-dark.svg">
  <source media="(prefers-color-scheme: light)" srcset="https://cdn.jsdelivr.net/gh/DavidHLP/DavidHLP@eca7d4423782a9388019923f56d9e28a0e000632/assets/systems-light.svg">
  <img alt="System Topology Index: ResiCache, UltiCode, BossAnalyze" src="https://cdn.jsdelivr.net/gh/DavidHLP/DavidHLP@eca7d4423782a9388019923f56d9e28a0e000632/assets/systems-light.svg" width="100%">
</picture>

### [ResiCache](https://github.com/DavidHLP/ResiCache) &nbsp;·&nbsp; `Spring Cache` `Redis` `Java 21` `Spring Boot 4`

Redis cache protection for Spring Cache. With `sync=true`, concurrent misses for the same key can share one load result within a JVM (with a distributed lock backend or an explicit local-only setting). The current source targets Java 21 and Spring Boot 4; check compatibility before choosing a published release.

↳ [Single-flight implementation](https://github.com/DavidHLP/ResiCache/blob/main/src/main/java/io/github/davidhlp/spring/cache/redis/cache/SyncSupport.java) &nbsp;·&nbsp; [Compatibility & boundaries](https://github.com/DavidHLP/ResiCache/blob/main/COMPATIBILITY.md)

### [UltiCode](https://github.com/DavidHLP/UltiCode) &nbsp;·&nbsp; `v1.0.4` `Java 17` `Redis Streams` `Docker` `Vue 3`

A self-hosted online judge for coding practice and contests, executing submissions in isolated Docker sandboxes. The latest public release is [v1.0.4](https://github.com/DavidHLP/UltiCode/releases/tag/v1.0.4). In the current source, with the submission outbox and its Streams adapter enabled, the dispatcher queues judge jobs in Redis Streams and retries failed dispatches.

↳ [v1.0.4 Release](https://github.com/DavidHLP/UltiCode/releases/tag/v1.0.4) &nbsp;·&nbsp; [Outbox dispatcher](https://github.com/DavidHLP/UltiCode/blob/main/services/submission/src/main/java/com/ulticode/modules/queue/outbox/dispatcher/JudgeOutboxDispatcher.java) &nbsp;·&nbsp; [Architecture](https://github.com/DavidHLP/UltiCode/blob/main/docs/ARCHITECTURE.md)

### [BossAnalyze](https://github.com/DavidHLP/BossAnalyze) &nbsp;·&nbsp; `Spring Cloud` `Spark` `Vue 3` `TypeScript`

Recruitment analytics with views for job roles, locations, and salary distributions. The [résumé workspace](https://github.com/DavidHLP/BossAnalyze/blob/main/frontend/README.md) supports editing and version history.

↳ [Repository](https://github.com/DavidHLP/BossAnalyze) &nbsp;·&nbsp; [Résumé workspace](https://github.com/DavidHLP/BossAnalyze/blob/main/frontend/README.md)

<br>

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="https://cdn.jsdelivr.net/gh/DavidHLP/DavidHLP@eca7d4423782a9388019923f56d9e28a0e000632/assets/rule-dark.svg">
  <source media="(prefers-color-scheme: light)" srcset="https://cdn.jsdelivr.net/gh/DavidHLP/DavidHLP@eca7d4423782a9388019923f56d9e28a0e000632/assets/rule-light.svg">
  <img alt="" src="https://cdn.jsdelivr.net/gh/DavidHLP/DavidHLP@eca7d4423782a9388019923f56d9e28a0e000632/assets/rule-light.svg" width="100%">
</picture>

## 02 / Engineering Notes

Selected traceable engineering notes from the bilingual knowledge base.

| Date | Note | Focus |
| :--- | :--- | :--- |
| <code>2026&#8209;11&#8209;27</code> | [Recoverable bulk extraction and large-table changes](https://davidhlp.github.io/blog/legacy/note/en/recoverable-batch-extraction/) | Partitioning, bounded batches, reconciliation, and database cutover. |
| <code>2026&#8209;09&#8209;08</code> | [Single-flight loading in ResiCache](https://davidhlp.github.io/blog/legacy/note/en/resicache-single-flight/) | How futures, a distributed lock, and a second cache check work together. |
| <code>2026&#8209;09&#8209;08</code> | [Recoverable judge delivery in UltiCode](https://davidhlp.github.io/blog/legacy/note/en/ulticode-outbox-redis-streams/) | Retries and recovery of pending stream entries. |

[More engineering notes on **RHINE LAB** →](https://davidhlp.github.io/)

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="https://cdn.jsdelivr.net/gh/DavidHLP/DavidHLP@eca7d4423782a9388019923f56d9e28a0e000632/assets/rule-dark.svg">
  <source media="(prefers-color-scheme: light)" srcset="https://cdn.jsdelivr.net/gh/DavidHLP/DavidHLP@eca7d4423782a9388019923f56d9e28a0e000632/assets/rule-light.svg">
  <img alt="" src="https://cdn.jsdelivr.net/gh/DavidHLP/DavidHLP@eca7d4423782a9388019923f56d9e28a0e000632/assets/rule-light.svg" width="100%">
</picture>
