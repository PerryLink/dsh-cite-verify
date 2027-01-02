# dsh-cite-verify Screenshot Storyboard

Purpose: Guide real-environment UI captures for the DSH Plugin Market listing (`docs/MARKET-zh.md`, `docs/MARKET-en.md`) without fabricating tool results.

## Existing Verified Assets (Retained)

- `docs/assets/dsh-cite-verify-tool-card-2026-12-13.png` — Real DSH Web UI tool-result card
- `docs/assets/dsh-cite-verify-flow-v5-light.svg` — Citation verification & REP v1 snapshot pipeline diagram
- `docs/social-preview.png` — Repository social preview banner

## Planned Real-Environment Shots (1440×900, Sanitized)

1. **Shot 1 — Multi-Registry Verification (`cite_verify`)**
   - **Scene**: Verify a public DOI (`10.1038/nature14539`) and an intentionally mismatched year/page BibTeX entry, displaying field-by-field diff (`pass`/`warn`/`fail`) and immutable snapshot hash.
2. **Shot 2 — Conservative Verdict (`skipped` vs `unchecked`)**
   - **Scene**: Demonstrate an unindexed DOI reported cleanly as `skipped` (never fabricated) alongside REP v1 record metadata.
3. **Shot 3 — Non-Destructive Repair & Export (`cite_fix` + `cite_export`)**
   - **Scene**: Show corrected BibTeX text output and GB/T 7714 / APA 7 formatted bibliography with explicit missing-field notices.
   - **Sanitization checklist**: Use only public DOIs/PMIDs/arXiv IDs; no personal email headers, local paths, or tokens visible.
