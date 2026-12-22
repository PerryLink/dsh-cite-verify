# Configuration / 配置说明

`dsh-cite-verify` 通过 `cordis.patch.yml` 注册四个引用核验工具，默认仅向白名单数据源（Crossref、PubMed E-utilities、arXiv Atom API）发起只读查询。

## 1. 工具列表

| 工具 | 职责 |
|---|---|
| `cite_verify` | 解析 DOI / PMID / arXiv / BibTeX，逐字段核对标题、作者、年份、期刊与页码，写入不可变快照与 REP v1 证据 |
| `cite_fix` | 以纯文本返回修正后的 BibTeX 条目，不直接改写磁盘文件 |
| `cite_export` | 按 GB/T 7714（顺序编码）、APA 7、IEEE、Vancouver、BibTeX、RIS 或 CSL-JSON 格式化已解析记录 |
| `cite_claim_support` | 核对原文段落是否支撑给定句子（词面重合、数字缺失、否定冲突与结论） |

## 2. 状态语义

- `not_found` 记为 `skipped`，不判定为编造；
- 网络超时或上游不可达记为 `unchecked`，不误判为引用错误。
