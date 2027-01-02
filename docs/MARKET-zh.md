# dsh-cite-verify（学术引用核验）

面向 DeepSeek Harness 的学术引用核验插件：通过 **Crossref**、**PubMed E-utilities** 与 **arXiv Atom API** 解析 DOI / PMID / arXiv / BibTeX，逐字段核对标题、作者、年份、期刊与页码，并留存不可变内容寻址快照与 **REP v1** 证据记录。

![dsh-cite-verify 工具卡片](assets/dsh-cite-verify-tool-card-2026-12-13.png)

## 适用场景

- **投稿前参考文献核查**：排查 AI 生成或手工整理文献中的错误年份、错拼作者、错配期刊与页码偏差。
- **无损修复与多格式导出**：在不改动本地 `.bib` 文件的前提下生成修正版 BibTeX，并导出 GB/T 7714、APA 7、IEEE、Vancouver、RIS、CSL-JSON。
- **审稿与学术诚信留痕**：保存上游原始响应快照与 REP v1 证据，支持与 `dsh-claim-verify`、`dsh-retraction-watch` 联动。

## 核心工具

- **`cite_verify`**：解析 DOI / PMID / arXiv / BibTeX，逐字段比对标题、作者姓氏、年份（`±1` 告警）、刊物与页码，生成不可变快照与 REP v1 记录。
- **`cite_fix`**：以纯文本输出修正后的 BibTeX，不改写本地磁盘文件。
- **`cite_export`**：按 GB/T 7714（顺序编码制）、APA 7、IEEE、Vancouver、BibTeX、RIS、CSL-JSON 导出，缺失字段明确提示而不臆测。
- **`cite_claim_support`**：核查论点与已核验引用元数据/摘要的对应关系。

## 工作流程

![dsh-cite-verify 核验流程图](assets/dsh-cite-verify-flow-v5-light.svg)

## 安装与配置

```bash
dsh plugin --profile <name> add dsh-cite-verify
```

端点、polite pool 联系邮箱请求头、超时及参数定义见 `docs/configuration.md`。

## 安全边界与兼容性

- **保守判定**：未查到（`not_found`）一律报告 `skipped` 而非造假；断网或上游异常报告 `unchecked`。
- **最小化外联**：仅向上游权威库发送引用标识符或检索词，绝不上传完整论文手稿；`cite_fix` 绝不写入本地 `.bib`。
- **兼容环境**：DSH `>=0.4.0-rc.1 <0.5.0-0`（已适配 `0.4.1-alpha.1` PTC 默认模式）· Node `^24.22.3 || >=26.13.1` · Apache-2.0。
