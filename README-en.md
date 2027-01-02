# dsh-cite-verify

[简体中文](README.md) · [繁體中文](README-zh-TW.md) · [English](README-en.md) · [日本語](README-ja.md) · [한국어](README-ko.md) · [हिन्दी](README-hi.md) · [Español](README-es.md) · [Português](README-pt.md) · [Français](README-fr.md) · [Deutsch](README-de.md) · [Русский](README-ru.md)

**Verify that academic citations exist and match authoritative metadata from Crossref, PubMed, and arXiv — backed by immutable REP v1 snapshots.**

- **Compatibility**: DeepSeek Harness `>=0.4.0-rc.1 <0.5.0-0` (adapted for `0.4.1-alpha.1` PTC default mode) · Node.js `^24.22.3 || >=26.13.1` · OS: Windows / macOS / Linux · License: Apache-2.0

![dsh-cite-verify real tool-result card in DeepSeek Harness Web UI](docs/assets/dsh-cite-verify-tool-card-2026-12-13.png)

## Overview

`dsh-cite-verify` verifies academic citations (DOI, PMID, arXiv ID, or BibTeX) against authoritative upstream registries — **Crossref**, **PubMed E-utilities**, and the **arXiv Atom API**. It compares title, authors, publication year, venue, and page numbers field by field, stores the exact upstream response as an immutable content-addressed snapshot, and emits a **REP v1** evidence record.

To avoid false accusations, unresolved identifiers (`not_found`) are reported as `skipped` rather than fabrication, and network failures are reported as `unchecked`.

## Quick Start

Install into your DeepSeek Harness profile:

```bash
dsh plugin --profile <name> add dsh-cite-verify
```

Ask the assistant to verify a DOI, PMID, arXiv ID, or BibTeX entry using `cite_verify`, generate a corrected BibTeX entry with `cite_fix`, or format verified references with `cite_export` — for example: *"Verify `10.1038/nature14539` with `cite_verify` and format it in GB/T 7714."*

## Core Capabilities

- **Multi-Registry Metadata Resolution (`cite_verify`)**: Resolves DOIs via Crossref, PMIDs via PubMed E-utilities, and arXiv IDs via the arXiv Atom API, comparing title (token similarity), author family names, year (`±1` warning), venue, and pages.
- **Immutable Evidence Snapshots**: Saves raw upstream responses as content-addressed snapshots and writes REP v1 records when `dsh-research-core` is mounted.
- **Non-Destructive BibTeX Repair (`cite_fix`)**: Returns a corrected BibTeX entry as text without editing local `.bib` files.
- **Multi-Style Citation Export (`cite_export`)**: Formats verified records in **GB/T 7714 (numeric)**, **APA 7**, **IEEE**, **Vancouver**, **BibTeX**, **RIS**, or **CSL-JSON**, flagging missing fields instead of guessing.
- **Claim-Citation Linking (`cite_claim_support`)**: Checks whether a cited record's metadata or abstract aligns with a claim reference.

## How It Works

![dsh-cite-verify verification pipeline](docs/assets/dsh-cite-verify-flow-v5-light.svg)

1. `cite_verify` parses the input identifier or BibTeX entry and queries Crossref, PubMed, or arXiv.
2. The raw upstream response is hashed and stored as an immutable snapshot, and each metadata field is compared deterministically.
3. Structured pass/warn/fail checks are emitted as REP v1 evidence for `cite_fix`, `cite_export`, or downstream `dsh-claim-verify` workflows.

## Commands, Tools & UI

| Tool | Purpose |
| :--- | :--- |
| `cite_verify` | Resolves DOI/PMID/arXiv/BibTeX via Crossref, PubMed, or arXiv and checks title, authors, year, venue, and pages |
| `cite_fix` | Generates a corrected BibTeX entry as plain text without editing local files |
| `cite_export` | Exports verified records in GB/T 7714, APA 7, IEEE, Vancouver, BibTeX, RIS, or CSL-JSON |
| `cite_claim_support` | Links and checks claim support against verified citation metadata |

## Configuration

All registry endpoints, polite-pool contact email headers, timeout settings, and tool parameter schemas are documented in [docs/configuration.md](docs/configuration.md).

## Security Boundaries, Permissions & Known Limitations

- **Read-only on local manuscripts**: `cite_fix` returns corrected BibTeX as text and never modifies manuscript or `.bib` files.
- **Conservative verdicts**: `not_found` is reported as `skipped` (never labeled fabricated), and offline/network failures are reported as `unchecked`.
- **Minimal external queries**: Sends only citation identifiers or query strings to Crossref, PubMed E-utilities, or arXiv Atom API; full manuscripts are never uploaded.

## Compatibility

DeepSeek Harness `>=0.4.0-rc.1 <0.5.0-0` (adapted for `0.4.1-alpha.1` PTC default mode) · Node.js `^24.22.3 || >=26.13.1` · OS: Windows / macOS / Linux · License: Apache-2.0.

## Extensions & Advanced Usage

- **Combine with `dsh-claim-verify`**: Pass REP evidence IDs from `cite_verify` into `claim_bind` to verify quoted text and numbers against the cited source.
- **Pair with `dsh-retraction-watch`**: Screen verified DOIs for retractions or expressions of concern prior to submission.

## FAQ

- **Why is an unfound DOI marked `skipped` instead of `fail`?** A DOI may be newly minted, embargoed, or indexed outside Crossref; `skipped` avoids false accusations of fabrication.
- **Does `cite_export` invent missing page numbers or volumes?** No. Missing metadata fields are explicitly reported rather than guessed.

## Ecosystem & Interoperability

`dsh-cite-verify` is part of the `dsh-research-pack` bundle and writes standard REP v1 evidence via `dsh-research-core`. See [docs/family.md](docs/family.md) for the full plugin family.

## Development & License

```bash
pnpm install
pnpm test
pnpm build
```

Licensed under the [Apache-2.0 License](LICENSE). Community plugin, not affiliated with DeepSeek.
