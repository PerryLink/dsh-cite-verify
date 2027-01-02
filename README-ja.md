# dsh-cite-verify

[简体中文](README.md) · [繁體中文](README-zh-TW.md) · [English](README-en.md) · [日本語](README-ja.md) · [한국어](README-ko.md) · [हिन्दी](README-hi.md) · [Español](README-es.md) · [Português](README-pt.md) · [Français](README-fr.md) · [Deutsch](README-de.md) · [Русский](README-ru.md)

**Crossref・PubMed・arXiv の公式メタデータと照合して学術引用の実在性と正確性を検証し、不変の REP v1 スナップショットを記録します。**

- **互換性**: DeepSeek Harness `>=0.4.0-rc.1 <0.5.0-0`（`0.4.1-alpha.1` PTC デフォルトモード対応）· Node.js `^24.22.3 || >=26.13.1` · Windows / macOS / Linux · Apache-2.0

![dsh-cite-verify ツールカード](docs/assets/dsh-cite-verify-tool-card-2026-12-13.png)

## 概要

`dsh-cite-verify` は DOI・PMID・arXiv ID・BibTeX 形式の引用を **Crossref**・**PubMed E-utilities**・**arXiv Atom API** に照会し、タイトル・著者・出版年・掲載誌・ページ番号をフィールド単位で検証します。上流の応答原文はコンテンツアドレス化された不変スナップショットとして保存され、**REP v1** 証跡レコードが出力されます。

誤った捏造指摘を防ぐため、未検出（`not_found`）は `skipped`、ネットワーク障害は `unchecked` として報告されます。

## クイックスタート

DeepSeek Harness プロファイルにインストールします：

```bash
dsh plugin --profile <name> add dsh-cite-verify
```

`cite_verify` で DOI/PMID/arXiv/BibTeX を検証し、`cite_fix` で修正済み BibTeX を生成したり、`cite_export` で GB/T 7714・APA 7・IEEE などの書式に出力したりできます。

## 主な機能

- **複数レジストリ照合（`cite_verify`）**: Crossref（DOI）、PubMed E-utilities（PMID）、arXiv Atom API（arXiv ID）から取得し、タイトル類似度・著者姓・出版年（`±1` 警告）・掲載誌・ページを照合します。
- **不変スナップショットと REP v1**: 上流レスポンス原文をハッシュ化して保存し、`dsh-research-core` 導入時は REP v1 証跡を登録します。
- **非破壊 BibTeX 修正（`cite_fix`）**: ローカルの `.bib` ファイルを書き換えず、修正済み BibTeX をテキストで返します。
- **多書式エクスポート（`cite_export`）**: **GB/T 7714**・**APA 7**・**IEEE**・**Vancouver**・**BibTeX**・**RIS**・**CSL-JSON** に対応し、欠損フィールドは推測せず明示します。
- **主張と引用の紐付け（`cite_claim_support`）**: 検証済み引用のメタデータ・要旨と主張参照の整合性を確認します。

## 動作の仕組み

![dsh-cite-verify 検証パイプライン](docs/assets/dsh-cite-verify-flow-v5-light.svg)

1. `cite_verify` が識別子または BibTeX を解析し、Crossref・PubMed・arXiv に照会します。
2. 応答原文を不変スナップショットとして保存し、各フィールドを決定論的に比較します。
3. pass/warn/fail の構造化チェックを REP v1 証跡として出力し、`cite_fix`・`cite_export` や `dsh-claim-verify` に連携します。

## コマンド・ツール・UI

| ツール | 用途 |
| :--- | :--- |
| `cite_verify` | DOI/PMID/arXiv/BibTeX を Crossref・PubMed・arXiv で照合し各フィールドを検証 |
| `cite_fix` | ディスク上のファイルを変更せず修正済み BibTeX をテキスト生成 |
| `cite_export` | 検証済みレコードを GB/T 7714・APA 7・IEEE・Vancouver・BibTeX・RIS・CSL-JSON へ出力 |
| `cite_claim_support` | 検証済み引用メタデータに対する主張の支持関係を点検 |

## 設定

エンドポイント、連絡先メールヘッダー（polite pool）、タイムアウト、パラメータスキーマは [docs/configuration.md](docs/configuration.md) を参照してください。

## セキュリティ境界・権限・既知の制限

- **ローカル原稿は読み取り専用**: `cite_fix` はテキストを返すのみで、原稿や `.bib` を書き換えません。
- **保守的な判定**: `not_found` は `skipped`、オフライン／通信エラーは `unchecked` として扱い、捏造と断定しません。
- **最小限の外部送信**: Crossref・PubMed・arXiv へ送信するのは識別子または検索文字列のみで、原稿本文は送信されません。

## 互換性

DeepSeek Harness `>=0.4.0-rc.1 <0.5.0-0`（`0.4.1-alpha.1` PTC デフォルトモード対応）· Node.js `^24.22.3 || >=26.13.1` · Windows / macOS / Linux · Apache-2.0。

## 拡張と高度な使い方

- **`dsh-claim-verify` との連携**: `cite_verify` の REP 証跡 ID を `claim_bind` に渡し、引用文や数値の一致を検証できます。
- **`dsh-retraction-watch` との併用**: 投稿前に検証済み DOI の撤回・懸念表明を一括確認できます。

## よくある質問

- **見つからない DOI が `fail` ではなく `skipped` になる理由は？** 新規発行や登録遅延・対象外索引の可能性があるため、誤判定を防ぐ設計です。
- **`cite_export` は欠損した巻号やページを補完しますか？** いいえ。欠損項目は推測せず明示的に報告します。

## エコシステムと相互運用性

`dsh-research-pack` の構成要素であり、`dsh-research-core` 経由で標準 REP v1 証跡を出力します。全プラグイン一覧は [docs/family.md](docs/family.md) を参照してください。

## 開発とライセンス

```bash
pnpm install
pnpm test
pnpm build
```

[Apache-2.0 ライセンス](LICENSE)で提供されます。コミュニティプラグインであり DeepSeek 公式ではありません。
