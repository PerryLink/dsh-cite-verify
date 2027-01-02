# Changelog

## [Unreleased]

## [0.2.22] - 2027-01-02

- Docs: standardize the 11-language READMEs, market docs, and documentation gate.
- Release: patch version bump.

## [0.2.21] - 2026-12-27

- Compatibility: support DeepSeek Harness `0.4.0-rc.1` and Node `>=24.9.0 <25 || >=26.13.1`.

## [0.2.19] - 2026-12-24

- Compatibility: align with DeepSeek Harness 0.4.0-alpha.1 (`dsh-v0.4.0-alpha.1`); refresh devDependencies/toolchain pins, append-only peer/engines clauses, and the five-language README verification stamps.

## [0.2.18] - 2026-12-23

- Maintenance release: sync the latest repository state, metadata and documentation.

## [0.2.17] - 2026-12-22

- Migrate peer/dev dependency from scoped `@perrylink/dsh-research-core` to bare `dsh-research-core`.

## [0.2.16] - 2026-12-21

- Maintenance release: sync the latest repository state, metadata and documentation.

## [0.2.15] - 2026-12-20

- Add v2 modules, tests and main-entry wiring.


## [0.2.14] - 2026-12-18

- Compatibility: verify against DeepSeek Harness 0.3.0-rc.4 and refresh the README verification stamps; devDependencies/toolchain pins are aligned to 0.3.0-rc.4 (engines.dsh/peers only append >=0.3.0-0 <0.4.0-0 where the previous range did not already admit it).

### Fixed

- Security, correctness, documentation, and DSH 0.3.x compatibility fixes from the 2026-12-14 audit; peer dependencies aligned to the 0.3 line.

## [0.2.13] - 2026-12-15
## [0.2.12] - 2026-12-13

### Changed

- Docs: the five-language README hero is now a **real tool-result-card screenshot** instead of an illustrative banner — `docs/assets/dsh-cite-verify-tool-card-2026-12-13.png`, captured with Playwright from the live DeepSeek Harness `dsh-v0.3.0-rc.1` Web UI rendering a fixture session whose tool result is this plugin's genuine `cite_verify` output on the repo's offline Crossref fixture `test/fixtures/crossref-work.json` (DOI 10.1000/xyz resolved; title and venue match; cited year 2021 against the record's 2020 flagged near/warn; evidence ev-cd217fa16b87). `capture.json` (new) and `screenshots.json` (new) record the capture as `real: true` together with the session fixture, generation command, selectors, assertions and sha256, plus how the input was constructed (the provider answer is the repo's offline test fixture; no network). README version lines synced to 0.2.12; `src/version.ts` bumped with `package.json`. Generated banner/flow/demo images stay in docs/assets as illustrative mockups. No code/API change.

## [0.2.11] - 2026-12-13

### Fixed

- Docs: add the "current version" line to all five READMEs (`0.2.11`, matching `package.json`).

### Changed

- Docs structure: added the canonical PerryLink family table where missing, made relative image URLs absolute (raw.githubusercontent.com), and added a compatibility section where absent. No code/API change.

## [0.2.10] - 2026-12-13

### Changed

- Image assets are now labelled as **Illustrative mockup** (frames rendered from real command output, not screenshots): README captions/alt text were corrected, and `capture.json`/`screenshots.json` record the illustrative flag. No code/API change.

## [0.2.9] - 2026-12-13

### Changed

- README 文件名从点号式（`README.<lang>.md`）改为连字符式（`README-<lang>.md`），使 npm 包页按字母序选中 `README.md` 而不是某个译文；同步更新五语切换链接、`package.json#files` 与 `verify-package` 清单。无代码/API 变化。

## [0.2.8] - 2026-12-12

- Compatibility: verify against DeepSeek Harness 0.3.0-rc.1 and refresh the five-language README verification stamps; declared ranges are aligned to 0.3.0-rc.1 (engines.dsh/peers only gain >=0.3.0-0 <0.4.0-0 where the previous range did not already admit it).

## [0.2.7] - 2026-12-12

- Compatibility: verify against DeepSeek Harness 0.3.0-alpha.1 and refresh the five-language README verification stamps; declared ranges are aligned to 0.3.0-alpha.1 (engines.dsh/peers only gain >=0.3.0-0 <0.4.0-0 where the previous range did not already admit it).

## [0.2.6] - 2026-12-05

- Compatibility: declare DeepSeek Harness 0.2.3-alpha.4 support (>=0.2.3-0 <0.3.0-0 in engines.dsh and every @deepseek-ai/dsh-* peer range) and refresh README verification stamps.

## [0.2.5] - 2026-12-04

### Added

- `cite_claim_support` can fall back to a provider abstract when the caller
  supplies a citation id but no `quote`. Crossref JATS abstracts and arXiv
  summaries are normalized to plain text; the result carries a warning that
  the abstract, not the caller's passage, was used. PubMed esummary does not
  return an abstract, so a PMID still needs an explicit `quote`.

## [0.2.4] - 2026-11-30

### Added

- `cite_claim_support`: compare a sentence with a supplied source passage and
  report `supported` / `partial` / `unsupported` / `contradicted` / `unchecked`
  with overlap, missing terms, missing numbers and negation conflict. A
  citation id is optional and only enriches metadata; the passage is the
  evidence. Deterministic, offline, and never edits a file.

## [0.2.3] - 2026-11-22

### Changed

- Marketplace display metadata: icon, localized title/description, author.

## [0.2.2] - 2026-11-22

- Compatibility: declare DeepSeek Harness 0.2.3-alpha.1 support (>=0.2.3-0 <0.3.0-0 in engines.dsh and every @deepseek-ai/dsh-* peer range) and refresh README verification stamps.

All notable changes to this project are documented here. The format follows
[Keep a Changelog](https://keepachangelog.com/en/1.1.0/), and this project
adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [0.2.0] - 2026-11-10

### Added

- `cite_export`: format a resolved record as GB/T 7714 (numeric), APA 7, IEEE,
  Vancouver, BibTeX, RIS or CSL-JSON, with `missing[]` reporting absent fields
  instead of inventing them. Identifier inputs reuse the same provider lookup
  and REP evidence path as `cite_verify`; a `record` object formats offline.
- `ResolvedSummary` now carries `volume`, `issue` and `publisher` from provider
  records, so exports do not need to re-fetch metadata.

## [0.1.1] - 2026-11-08

### Changed

- Release-engineering refresh: CHANGELOG accuracy, package metadata and authors; no runtime changes.

## [0.1.0] - 2026-11-08

### Fixed

- `notFound` is now true only for a definitive provider 404 with no failed
  lookup; network/timeout/5xx/parse failures set a new `lookupError` flag and
  the tool render says "lookup failed" instead of "no record found".
- Batch duplicates are marked with `duplicate: true` and no longer downgrade a
  metadata `fail` to `warn`; non-failing duplicates are raised to `warn`.
- Re-verifying the same provider answer no longer fails with `STORE_ERROR`:
  evidence identity is the immutable snapshot plus the checks, and its
  timestamps come from the snapshot, so an unchanged answer dedupes while a
  different cited expectation produces distinct evidence.
- PubMed `Family Initials` authors compare correctly against Crossref
  `Family, Given` authors (`Doe J` ≡ `Doe, Jane`) instead of being reported as
  a mismatch.
- BibTeX entries written with parentheses (`@article(key, ...)`) terminate at
  the matching `)` and no longer swallow the following entry.
- Benchmark results are published (see README) rather than listed as pending.

First release: citation existence and metadata verification.

### Added

- `cite_verify`: DOI (Crossref), PMID (PubMed E-utilities) and arXiv (Atom API)
  resolution with field-by-field metadata checks (title/author/year/venue/pages),
  two-source title cross-check, record-level update-notice surfacing, and a REP
  v1 evidence item holding the exact provider response.
- `cite_batch`: bounded-concurrency reference-list verification with per-item
  failure isolation and duplicate detection.
- `cite_fix`: corrected BibTeX **as text** with an explicit field diff list;
  never writes to disk and preserves unknown fields and the citation key.
- Bounded HTTP client: HTTPS-only exact-host allowlist, manual redirect
  re-validation, per-request timeout, per-host minimum interval, one retry on
  429/503, SSRF-resistant hop checks.
- Response cache with TTL and a `fresh` bypass.
- `not_found` is always a `skipped` check and leaves the evidence `unchecked`.
- 56 tests across HTTP bounds, BibTeX, comparison, verification, runtime and
  tool surface; every provider interaction is scripted (CI is offline).

### Known limitations

- Retraction status is not queried (record-level update notices only).
- OpenAlex is allowlisted but not yet used as a second opinion.
- Benchmark adapter and frozen-fixture results are published in the README;
  the dataset is synthetic and is not a real-world accuracy claim.
