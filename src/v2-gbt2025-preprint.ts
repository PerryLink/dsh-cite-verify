export type Gbt7714Version = '2025' | '2015';

export const DEFAULT_GBT7714_VERSION: Gbt7714Version = '2025';

export interface CitationCandidate {
  id: string;
  title: string;
  doi?: string;
  arxivId?: string;
  biorxivId?: string;
  publishedDoi?: string;
  year?: number;
}

/**
 * Resolves the active GB/T 7714 citation standard version.
 * Defaults to GB/T 7714-2025 (effective 2026-07-01), with explicit `--gbt-version 2015` fallback.
 */
export function resolveGbt7714Version(flag?: string): {
  version: Gbt7714Version;
  effectiveDate: string;
} {
  if (flag === '2015') {
    return { version: '2015', effectiveDate: '2015-12-01' };
  }
  return { version: '2025', effectiveDate: '2026-07-01' };
}

function normalizeTitleKey(title: string): string {
  return String(title || '')
    .toLowerCase()
    .replace(/[^a-z0-9\u4e00-\u9fff]+/g, ' ')
    .trim();
}

/**
 * Deduplicates preprints (arXiv / bioRxiv) against their peer-reviewed published DOI
 * so the same work is never double-counted in citation verification.
 */
export function deduplicatePreprintCitations(items: readonly CitationCandidate[]): {
  canonical: CitationCandidate[];
  mergedPreprints: Array<{ preprintId: string; mergedIntoId: string; reason: string }>;
} {
  const byPublishedDoi = new Map<string, CitationCandidate>();
  const byTitle = new Map<string, CitationCandidate>();

  // Prefer peer-reviewed entries (with doi and without arxiv/biorxiv only)
  const sorted = [...items].sort((a, b) => {
    const aPub = a.doi && !a.arxivId && !a.biorxivId ? 0 : 1;
    const bPub = b.doi && !b.arxivId && !b.biorxivId ? 0 : 1;
    return aPub - bPub;
  });

  const canonical: CitationCandidate[] = [];
  const mergedPreprints: Array<{ preprintId: string; mergedIntoId: string; reason: string }> = [];

  for (const item of sorted) {
    const normDoi = (item.publishedDoi || item.doi || '').toLowerCase().trim();
    const normTitle = normalizeTitleKey(item.title);
    const isPreprint = Boolean(item.arxivId || item.biorxivId);

    if (isPreprint && normDoi && byPublishedDoi.has(normDoi)) {
      mergedPreprints.push({
        preprintId: item.id,
        mergedIntoId: byPublishedDoi.get(normDoi)!.id,
        reason: 'published_doi_match',
      });
      continue;
    }

    if (isPreprint && normTitle && byTitle.has(normTitle)) {
      mergedPreprints.push({
        preprintId: item.id,
        mergedIntoId: byTitle.get(normTitle)!.id,
        reason: 'normalized_title_match',
      });
      continue;
    }

    canonical.push(item);
    if (normDoi && !byPublishedDoi.has(normDoi)) byPublishedDoi.set(normDoi, item);
    if (normTitle && !byTitle.has(normTitle)) byTitle.set(normTitle, item);
  }

  return { canonical, mergedPreprints };
}
