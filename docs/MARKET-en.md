# dsh-cite-verify (Academic Citation Verification)

Verify that academic citations (DOI, PMID, arXiv ID, or BibTeX) exist and match authoritative metadata from **Crossref**, **PubMed E-utilities**, and the **arXiv Atom API** — backed by immutable content-addressed snapshots and **REP v1** evidence records.

![dsh-cite-verify tool card](assets/dsh-cite-verify-tool-card-2026-12-13.png)

## Who It Is For

- **Pre-submission bibliography QA**: Catch mismatched titles, author names, publication years, venues, and page numbers before submission.
- **Non-destructive repair & export**: Generate corrected BibTeX as text without editing local `.bib` files, and export GB/T 7714, APA 7, IEEE, Vancouver, RIS, or CSL-JSON.
- **Auditable research pipelines**: Persist raw upstream responses and REP v1 records for downstream `dsh-claim-verify` and `dsh-retraction-watch` checks.

## Key Tools

- **`cite_verify`**: Resolves DOI/PMID/arXiv/BibTeX against Crossref, PubMed, or arXiv, compares fields deterministically, and records immutable snapshots + REP v1 evidence.
- **`cite_fix`**: Returns corrected BibTeX as plain text without touching local `.bib` files.
- **`cite_export`**: Formats verified citations in GB/T 7714, APA 7, IEEE, Vancouver, BibTeX, RIS, or CSL-JSON while explicitly reporting missing fields.
- **`cite_claim_support`**: Checks claim alignment against verified citation metadata and abstracts.

## Workflow

![dsh-cite-verify verification pipeline](assets/dsh-cite-verify-flow-v5-light.svg)

## Installation & Configuration

```bash
dsh plugin --profile <name> add dsh-cite-verify
```

See `docs/configuration.md` for registry endpoints, polite-pool email headers, timeouts, and full schemas.

## Security Boundary & Compatibility

- **Conservative verdicts**: `not_found` is reported as `skipped` (never accused of fabrication) and network errors as `unchecked`.
- **Minimal network scope**: Only citation identifiers or query strings are sent to Crossref, PubMed, or arXiv; full manuscripts are never uploaded.
- **Compatibility**: DSH `>=0.4.0-rc.1 <0.5.0-0` (adapted for `0.4.1-alpha.1` PTC default mode) · Node `^24.22.3 || >=26.13.1` · Apache-2.0.
