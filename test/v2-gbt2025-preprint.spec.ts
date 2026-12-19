import { describe, expect, it } from 'vitest';
import {
  resolveGbt7714Version,
  deduplicatePreprintCitations,
} from '../src/v2-gbt2025-preprint.js';

describe('dsh-cite-verify v2 GB/T 7714-2025 default and preprint dedup', () => {
  it('defaults to GB/T 7714-2025 and supports --gbt-version 2015 fallback', () => {
    expect(resolveGbt7714Version()).toEqual({ version: '2025', effectiveDate: '2026-07-01' });
    expect(resolveGbt7714Version('2015')).toEqual({ version: '2015', effectiveDate: '2015-12-01' });
  });

  it('merges arXiv/bioRxiv preprints into their published DOI record', () => {
    const res = deduplicatePreprintCitations([
      { id: 'c1', title: 'Attention Scaling Laws', arxivId: '2501.00001', publishedDoi: '10.1000/j.2025.1' },
      { id: 'c2', title: 'Attention Scaling Laws', doi: '10.1000/j.2025.1', year: 2025 },
      { id: 'c3', title: 'Distinct Paper', doi: '10.1000/j.2025.2', year: 2025 },
    ]);
    expect(res.canonical.map((c) => c.id)).toEqual(['c2', 'c3']);
    expect(res.mergedPreprints).toHaveLength(1);
    expect(res.mergedPreprints[0]?.preprintId).toBe('c1');
    expect(res.mergedPreprints[0]?.mergedIntoId).toBe('c2');
  });
});
