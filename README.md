# dsh-cite-verify

[简体中文](README.md) · [繁體中文](README-zh-TW.md) · [English](README-en.md) · [日本語](README-ja.md) · [한국어](README-ko.md) · [हिन्दी](README-hi.md) · [Español](README-es.md) · [Português](README-pt.md) · [Français](README-fr.md) · [Deutsch](README-de.md) · [Русский](README-ru.md)

**Verify that academic citations exist and match authoritative metadata from Crossref, PubMed, and arXiv — backed by immutable REP v1 snapshots.**

[![License](https://img.shields.io/badge/license-Apache%202.0-blue.svg)](LICENSE) [![Node](https://img.shields.io/badge/node-%5E24.22.3%20%7C%7C%20%3E%3D26.13.1-339933?style=flat-square&labelColor=2B3245)](package.json)

![dsh-cite-verify real tool-result card in DeepSeek Harness Web UI](docs/assets/dsh-cite-verify-tool-card-2026-12-13.png)

<!-- automd:npm-downloads -->
> npm 累计下载量：**5,031**（2026-11-08 至 2026-12-21，[官方 API 核验](https://api.npmjs.org/downloads/point/2026-11-08:2026-12-21/dsh-cite-verify)；npm 官方口径，含 CI/镜像/爬虫）
<!-- /automd:npm-downloads -->


### Try This First

> Verify DOI `10.1038/nature14539` with `cite_verify` and format the resolved reference in GB/T 7714 using `cite_export`.

## Overview

`dsh-cite-verify` verifies academic citations (DOI, PMID, arXiv ID, or BibTeX) against authoritative upstream registries — **Crossref**, **PubMed E-utilities**, and the **arXiv Atom API**. It checks title, authors, publication year, venue, and page numbers field by field, stores the exact upstream response as an immutable snapshot, and records a **REP v1** evidence item.

To prevent false accusations, unresolved identifiers (`not_found`) are reported as `skipped` rather than fabrication, and network failures are reported as `unchecked`.

## Quick Start

Install into your DeepSeek Harness profile:

```bash
dsh plugin --profile <name> add dsh-cite-verify
```

Ask the assistant to verify a DOI, PMID, arXiv ID, or BibTeX entry using `cite_verify`, generate a corrected BibTeX entry with `cite_fix`, or format verified references with `cite_export` — for example: *"Verify `10.1038/nature14539` with `cite_verify` and format it in GB/T 7714."*

> **Network & scope note**: Makes read-only metadata lookups to Crossref, PubMed, or arXiv using only citation identifiers/queries (your manuscript is never uploaded). Works standalone or with `dsh-research-core` for persisted REP v1 ledgers.

## Core Capabilities

- **Multi-Registry Metadata Resolution (`cite_verify`)**: Resolves DOIs via Crossref, PMIDs via PubMed E-utilities, and arXiv IDs via the arXiv Atom API, then compares title (token similarity), author family names, year (`±1` flagged as warning), venue, and pages.
- **Immutable Evidence Snapshots**: Saves the provider's raw response as a content-addressed snapshot and registers structured REP v1 checks when `dsh-research-core` is mounted.
- **Non-Destructive BibTeX Repair (`cite_fix`)**: Returns a corrected BibTeX entry as text without modifying local `.bib` files.
- **Multi-Style Citation Export (`cite_export`)**: Formats resolved records into **GB/T 7714 (numeric)**, **APA 7**, **IEEE**, **Vancouver**, **BibTeX**, **RIS**, or **CSL-JSON**, explicitly flagging missing fields instead of guessing.
- **Claim-Citation Linking (`cite_claim_support`)**: Checks whether a cited record's available metadata/abstract aligns with a claim reference.

## How It Works

![dsh-cite-verify verification pipeline](docs/assets/dsh-cite-verify-flow-v5-light.svg)

1. `cite_verify` parses the input identifier or BibTeX entry and queries the corresponding registry (Crossref, PubMed, or arXiv).
2. The raw upstream response is hashed and stored as an immutable snapshot, and each metadata field is compared deterministically against the user's citation.
3. Structured pass/warn/fail checks are emitted as REP v1 evidence, ready for `cite_fix`, `cite_export`, or downstream `dsh-claim-verify` workflows.

## Commands, Tools & UI

| Tool | Purpose |
| --- | --- |
| `cite_verify` | Resolves DOI/PMID/arXiv/BibTeX against Crossref, PubMed, or arXiv and checks title, authors, year, venue, and pages |
| `cite_fix` | Generates a corrected BibTeX entry as plain text without editing files on disk |
| `cite_export` | Exports verified records in GB/T 7714, APA 7, IEEE, Vancouver, BibTeX, RIS, or CSL-JSON |
| `cite_claim_support` | Links and checks claim support against verified citation metadata |

## Configuration

All registry endpoints, contact email headers (polite pool), timeout settings, and tool parameter schemas are documented in [docs/configuration.md](docs/configuration.md).

## Security Boundaries, Permissions & Known Limitations

- **Read-only on local files**: `cite_fix` returns corrected BibTeX as text and never writes to your manuscript or `.bib` files.
- **Conservative verdicts**: `not_found` is reported as `skipped` (never automatically labeled as hallucinated or fabricated), and offline/network errors are reported as `unchecked`.
- **External API calls**: Sends only citation identifiers or query strings to Crossref, PubMed E-utilities, or arXiv Atom API; full manuscripts are never uploaded.

## Compatibility

<!-- automd:compat -->
DeepSeek Harness `>=0.4.0-rc.1 <0.5.0-0` (adapted for `0.4.1-alpha.1` PTC default mode) · Node.js `^24.22.3 || >=26.13.1` · OS: Windows / macOS / Linux · License: Apache-2.0
<!-- /automd:compat -->

## Extensions & Advanced Usage

- **Combine with `dsh-claim-verify`**: Pass REP evidence IDs created by `cite_verify` into `claim_bind` to verify that quoted text and numbers actually match the cited source.
- **Pair with `dsh-retraction-watch`**: Screen verified DOIs for retractions or expressions of concern before manuscript submission.

## FAQ

**Why is an unfound DOI marked `skipped` instead of `fail`?**
A DOI may be newly minted, embargoed, or indexed outside Crossref. Reporting `skipped` avoids false-positive accusations of citation fabrication.

**Does `cite_export` fill in missing page numbers or volumes?**
No. Any missing metadata field is explicitly reported rather than guessed.

## Ecosystem & Interoperability

`dsh-cite-verify` is part of the `dsh-research-pack` bundle and writes standard REP v1 evidence via `dsh-research-core`. See all 99 plugins in [docs/family.md](docs/family.md).

## Development & License

```bash
pnpm install
pnpm test
pnpm build
```

Licensed under the [Apache-2.0 License](LICENSE). Community plugin, not affiliated with DeepSeek.

<!-- automd:footer -->

### 从 DSH Desktop 市场安装

所有 PerryLink 插件均可在 DSH Desktop 内置市场中浏览：**市场 → 来源 → 添加来源 → 粘贴** `https://perrylink-dsh-catalog.perrylink.workers.dev/catalog-source.json` **→ 选中**。安装仍需通过市场的 npm 身份校验与你的确认。
<!-- /automd:footer -->
