# dsh-cite-verify

**基于 Crossref、PubMed 与 arXiv 权威元数据核验学术引文真伪与字段准确性，并生成不可变 REP v1 证据快照。**

[![License](https://img.shields.io/badge/license-Apache%202.0-blue.svg)](LICENSE) [![Node](https://img.shields.io/badge/node-%5E22.19.0%20%7C%7C%20%3E%3D24.9.0-brightgreen.svg)]()

[English](README-en.md)

![dsh-cite-verify 在 DeepSeek Harness Web UI 中的真实工具结果卡片](docs/assets/dsh-cite-verify-tool-card-2026-12-13.png)

<!-- automd:npm-downloads -->
> npm 累计下载量：**5,031**（2026-11-08 至 2026-12-21，[官方 API 核验](https://api.npmjs.org/downloads/point/2026-11-08:2026-12-21/dsh-cite-verify)；npm 官方口径，含 CI/镜像/爬虫）
<!-- /automd:npm-downloads -->

## 简介

`dsh-cite-verify` 通过 **Crossref**、**PubMed E-utilities** 与 **arXiv Atom API** 核验学术引文（DOI、PMID、arXiv 编号或 BibTeX）。它会逐项比对标题、作者、年份、期刊/会议与页码，将上游权威接口的原始响应保存为不可变快照，并生成 **REP v1** 证据记录。

为避免误判，未查到的记录（`not_found`）会被标记为 `skipped` 而非“伪造”，网络故障会被标记为 `unchecked`。

## 快速上手

在 DeepSeek Harness 配置中安装该插件：

```bash
dsh plugin --profile <name> add dsh-cite-verify
```

安装后即可在对话中调用 `cite_verify` 核验 DOI / PMID / arXiv / BibTeX，调用 `cite_fix` 获取修正后的 BibTeX 文本，或调用 `cite_export` 导出标准引文格式。

## 核心能力

- **多源权威元数据核验（`cite_verify`）**：通过 Crossref 解析 DOI、PubMed E-utilities 解析 PMID、arXiv Atom API 解析 arXiv 编号，并逐项校验标题（词元相似度）、作者姓氏、年份（相差 ±1 年发出告警）、发表载体与页码。
- **不可变证据快照**：将上游原始响应以内容寻址方式保存为快照，并在挂载 `dsh-research-core` 时自动写入 REP v1 证据项。
- **无损 BibTeX 修正（`cite_fix`）**：仅以纯文本形式返回修正后的 BibTeX 条目，绝不直接改写本地 `.bib` 文件。
- **多格式标准引文导出（`cite_export`）**：支持 **GB/T 7714（顺序编码制）**、**APA 7**、**IEEE**、**Vancouver**、**BibTeX**、**RIS** 与 **CSL-JSON**，缺失字段如实标注，绝不猜测补全。
- **论断与引文关联核查（`cite_claim_support`）**：基于已核验的引文元数据检查论断与引用来源的对应关系。

## 工作原理

![dsh-cite-verify 核验流程图](docs/assets/dsh-cite-verify-flow-v5-light.svg)

1. `cite_verify` 解析输入的标识符或 BibTeX 条目，并向对应权威源（Crossref、PubMed 或 arXiv）发起元数据查询。
2. 上游原始响应经哈希后保存为不可变快照，系统以确定性规则逐字段比对待核验引文。
3. 核验结论写入 REP v1 证据记录，可直接供 `cite_fix`、`cite_export` 或下游 `dsh-claim-verify` 复用。

## 命令、工具与界面

| 工具名 | 用途 |
| --- | --- |
| `cite_verify` | 通过 Crossref / PubMed / arXiv 核验 DOI、PMID、arXiv 或 BibTeX 的标题、作者、年份、载体与页码 |
| `cite_fix` | 以纯文本返回修正后的 BibTeX 条目，不修改本地文件 |
| `cite_export` | 将核验后的记录导出为 GB/T 7714、APA 7、IEEE、Vancouver、BibTeX、RIS 或 CSL-JSON |
| `cite_claim_support` | 关联已核验引文元数据并核查论断支撑关系 |

## 配置

上游接口地址、礼貌池联系邮箱（polite pool）、超时时间及全部工具参数说明，请参阅 [docs/configuration.md](docs/configuration.md)。

## 安全边界、权限与已知限制

- **本地文件只读**：`cite_fix` 仅输出修正文本，不会修改你的论文草稿或 `.bib` 文件。
- **保守判定策略**：查无记录（`not_found`）记为 `skipped`，断网或超时记为 `unchecked`，不会将未命中草率判定为“编造引文”。
- **最小化外发数据**：仅向 Crossref、PubMed 或 arXiv 发送引文标识符或检索字段，绝不上传论文全文。

## 兼容性

<!-- automd:compat -->
DeepSeek Harness `>=0.4.0-rc.1` · Node.js `^24.22.3 || >=26.13.1` · 系统：Windows / macOS / Linux · 许可证：Apache-2.0
<!-- automd:compat -->

## 扩展与进阶

- **联动 `dsh-claim-verify`**：将 `cite_verify` 生成的 REP 证据 ID 传入 `claim_bind`，进一步核验正文引述与数值是否与来源一致。
- **联动 `dsh-retraction-watch`**：在投稿前对已核验的 DOI 批量排查撤稿或关切声明。

## FAQ

**为什么查不到的 DOI 会标记为 `skipped` 而不是 `fail`？**
新注册 DOI、延迟入库或非 Crossref 注册机构的文献可能暂时查不到。标记为 `skipped` 可避免将真实文献误判为伪造。

**`cite_export` 会自动补全缺失的卷期或页码吗？**
不会。缺失字段会明确提示，绝不凭空编造。

## 生态与互操作

`dsh-cite-verify` 已内置于 `dsh-research-pack` 合集包，并通过 `dsh-research-core` 写入标准 REP v1 证据。完整 99 个插件目录请参阅 [docs/family.md](docs/family.md)。

## 开发与许可证

```bash
pnpm install
pnpm test
pnpm build
```

基于 [Apache-2.0 许可证](LICENSE) 开源。社区插件，与 DeepSeek 官方无关。

<!-- automd:footer -->
