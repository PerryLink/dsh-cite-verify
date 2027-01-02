# dsh-cite-verify

[简体中文](README.md) · [繁體中文](README-zh-TW.md) · [English](README-en.md) · [日本語](README-ja.md) · [한국어](README-ko.md) · [हिन्दी](README-hi.md) · [Español](README-es.md) · [Português](README-pt.md) · [Français](README-fr.md) · [Deutsch](README-de.md) · [Русский](README-ru.md)

**核驗學術引用是否真實存在且中繼資料準確：透過 Crossref、PubMed 與 arXiv 逐欄位比對並留存不可變 REP v1 快照。**

- **相容性**：DeepSeek Harness `>=0.4.0-rc.1 <0.5.0-0`（已適配 `0.4.1-alpha.1` PTC 預設模式）· Node.js `^24.22.3 || >=26.13.1` · Windows / macOS / Linux · Apache-2.0

![dsh-cite-verify 工具卡片](docs/assets/dsh-cite-verify-tool-card-2026-12-13.png)

## 概覽

`dsh-cite-verify` 針對 DOI、PMID、arXiv ID 或 BibTeX 項目，向 **Crossref**、**PubMed E-utilities** 與 **arXiv Atom API** 查詢權威中繼資料，逐欄位比對標題、作者、年份、期刊／會議與頁碼，並以內容定址快照及 **REP v1** 證據記錄留存原始回應。

為避免誤判造假，未查獲的識別碼（`not_found`）一律回報為 `skipped`，網路異常則回報為 `unchecked`。

## 快速開始

安裝至 DeepSeek Harness 設定檔：

```bash
dsh plugin --profile <name> add dsh-cite-verify
```

呼叫 `cite_verify` 核驗 DOI、PMID、arXiv ID 或 BibTeX，以 `cite_fix` 產生修正後的 BibTeX 文字，或用 `cite_export` 匯出標準格式引用（例如驗證 `10.1038/nature14539` 並輸出 GB/T 7714 格式）。

## 核心能力

- **多權威庫解析（`cite_verify`）**：分別透過 Crossref、PubMed E-utilities 與 arXiv Atom API 解析 DOI/PMID/arXiv，逐欄比對標題相似度、作者姓氏、年份（`±1` 警示）、刊物與頁碼。
- **不可變證據快照**：以內容定址方式保存上游原始回應，並在掛載 `dsh-research-core` 時寫入 REP v1 證據記錄。
- **無損 BibTeX 修復（`cite_fix`）**：僅回傳修正後的純文字 BibTeX，絕不直接改寫本機 `.bib` 檔案。
- **多格式匯出（`cite_export`）**：支援 **GB/T 7714（順序編碼制）**、**APA 7**、**IEEE**、**Vancouver**、**BibTeX**、**RIS** 與 **CSL-JSON**，缺漏欄位明確標註而不臆測。
- **論點與引用關聯（`cite_claim_support`）**：核查已驗證引用的中繼資料／摘要與論點參照是否一致。

## 工作原理

![dsh-cite-verify 核驗流程圖](docs/assets/dsh-cite-verify-flow-v5-light.svg)

1. `cite_verify` 解析輸入的識別碼或 BibTeX，向 Crossref、PubMed 或 arXiv 發起查詢。
2. 對上游原始回應計算雜湊並存為不可變快照，再逐欄位進行確定性比對。
3. 輸出結構化 pass/warn/fail 的 REP v1 證據，銜接 `cite_fix`、`cite_export` 或下游 `dsh-claim-verify`。

## 命令、工具與介面

| 工具 | 用途 |
| :--- | :--- |
| `cite_verify` | 透過 Crossref、PubMed 或 arXiv 解析 DOI/PMID/arXiv/BibTeX 並核對標題、作者、年份、刊物與頁碼 |
| `cite_fix` | 以純文字產生修正後的 BibTeX，不更動磁碟檔案 |
| `cite_export` | 以 GB/T 7714、APA 7、IEEE、Vancouver、BibTeX、RIS 或 CSL-JSON 匯出已驗證記錄 |
| `cite_claim_support` | 關聯並核對論點與已驗證引用中繼資料 |

## 設定

所有上游端點、禮貌池聯絡信箱標頭、逾時設定與工具參數結構詳見 [docs/configuration.md](docs/configuration.md)。

## 安全邊界、權限與已知限制

- **本機文稿唯讀**：`cite_fix` 僅輸出修正文字，絕不修改手稿或 `.bib` 檔。
- **保守判定**：`not_found` 標記為 `skipped`（不判定為偽造），離線或網路錯誤標記為 `unchecked`。
- **最小化外連查詢**：僅向 Crossref、PubMed 或 arXiv 傳送引用識別碼／查詢字串，絕不上傳完整論文。

## 相容性

DeepSeek Harness `>=0.4.0-rc.1 <0.5.0-0`（已適配 `0.4.1-alpha.1` PTC 預設模式）· Node.js `^24.22.3 || >=26.13.1` · Windows / macOS / Linux · Apache-2.0。

## 擴充與進階用法

- **銜接 `dsh-claim-verify`**：將 `cite_verify` 產生的 REP 證據 ID 傳入 `claim_bind`，進一步核對引文與數值。
- **搭配 `dsh-retraction-watch`**：在投稿前針對已驗證 DOI 進行撤稿與關注聲明篩查。

## 常見問題

- **為何查無 DOI 顯示 `skipped` 而非 `fail`？** DOI 可能剛註冊、尚在封存期或未被 Crossref 收錄，回報 `skipped` 可避免誤判造假。
- **`cite_export` 會自動補全缺漏頁碼或卷期嗎？** 不會，缺少的欄位會明確標示而不會猜測。

## 生態與互通

屬於 `dsh-research-pack` 組合並透過 `dsh-research-core` 寫入標準 REP v1 證據，完整外掛家族請見 [docs/family.md](docs/family.md)。

## 開發與授權

```bash
pnpm install
pnpm test
pnpm build
```

採用 [Apache-2.0 授權條款](LICENSE)。社群外掛，與 DeepSeek 無官方隸屬關係。
