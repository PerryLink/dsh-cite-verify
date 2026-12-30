/**
 * `cite_claim_support` — does the cited source support the sentence?
 *
 * The existing tools verify that a citation exists and that its metadata is
 * right. This tool compares the claim with a supplied source passage and
 * reports overlap, missing numbers, negation conflict and a verdict. It never
 * edits a file and never treats a provider lookup as evidence for the claim.
 * @module dsh-cite-verify/tools/claim-support
 */
import { defineTool } from '@deepseek-ai/dsh-tools'
import type { CiteVerifyRuntime } from '../runtime.ts'
import { ERROR_SCHEMA, RESOLVED_SCHEMA } from './shared.ts'

const OUTCOME_SCHEMA = {
  type: 'object',
  additionalProperties: false,
  properties: {
    ok: { type: 'boolean', required: true },
    verdict: { type: 'string' },
    overlap: { type: 'number' },
    claimTerms: { type: 'array', items: { type: 'string' } },
    missingTerms: { type: 'array', items: { type: 'string' } },
    missingNumbers: { type: 'array', items: { type: 'string' } },
    negationConflict: { type: 'boolean' },
    evidence: { type: 'string' },
    citation: RESOLVED_SCHEMA,
    warnings: { type: 'array', items: { type: 'string' } },
    error: ERROR_SCHEMA,
  },
} as const

const STOP = new Set([
  'the', 'a', 'an', 'and', 'or', 'but', 'of', 'to', 'in', 'on', 'for', 'with', 'by', 'from', 'as', 'is', 'are',
  'was', 'were', 'be', 'been', 'being', 'this', 'that', 'these', 'those', 'it', 'its', 'may', 'can', 'could',
  'would', 'should', 'we', 'our', 'they', 'their', 'has', 'have', 'had', 'do', 'does', 'did', 'more', 'most',
  'than', 'also', 'such', 'not', 'no', 'never', 'without',
])

/** Terms used to compare a claim with a passage. CJK text adds unigrams and bigrams. */
export function claimTerms(text: string): string[] {
  const terms = new Set<string>()
  for (const match of String(text).toLowerCase().matchAll(/[\p{L}\p{N}]+/gu)) {
    const token = match[0]
    if (/^[\u3400-\u9fff]+$/u.test(token)) {
      for (let index = 0; index < token.length; index += 1) terms.add(token[index] ?? '')
      for (let index = 0; index < token.length - 1; index += 1) terms.add(token.slice(index, index + 2))
      continue
    }
    if (token.length > 2 && !STOP.has(token)) terms.add(token)
  }
  return [...terms].filter(Boolean)
}

function numbersOf(text: string): string[] {
  return [...String(text).matchAll(/\d+(?:\.\d+)?/g)].map((match) => match[0])
}

function hasNegation(text: string): boolean {
  const latin = /\b(?:not|no|never|without|none|neither|nor|cannot)\b|n't\b/iu.test(text)
  // CJK negation characters are also common inside non-negating words
  // (未来, 非常, 不断, ...). Strip those compounds before testing the chars.
  const cjk = text
    .replace(/未来|非常|不断|不仅|不少|不同|不论|不管|无论|无锡|非正式|非法|非政府|非营利|非线性|非零|不过|不久|不妨|不禁|不料|不如|不得不/gu, '')
  return latin || /不|没|无|未|非/u.test(cjk)
}

export interface ClaimSupportEvaluation {
  readonly verdict: 'supported' | 'partial' | 'unsupported' | 'contradicted' | 'unchecked'
  readonly overlap: number
  readonly claimTerms: string[]
  readonly missingTerms: string[]
  readonly missingNumbers: string[]
  readonly negationConflict: boolean
  readonly evidence: string
  readonly warnings: string[]
}

/**
 * Compare a claim with a source passage. Deterministic and offline.
 * @param claim - the sentence whose support is being checked.
 * @param quote - the source passage, or undefined when only metadata is available.
 * @param minOverlap - fraction of claim terms required for `supported`.
 */
export function evaluateClaimSupport(claim: string, quote: string | undefined, minOverlap = 0.8): ClaimSupportEvaluation {
  const claimTokens = claimTerms(claim)
  const warnings: string[] = []
  if (claimTokens.length === 0) {
    return {
      verdict: 'unchecked',
      overlap: 0,
      claimTerms: [],
      missingTerms: [],
      missingNumbers: [],
      negationConflict: false,
      evidence: '',
      warnings: ['the claim has no comparable terms'],
    }
  }
  if (quote === undefined || quote.trim() === '') {
    return {
      verdict: 'unchecked',
      overlap: 0,
      claimTerms: claimTokens,
      missingTerms: claimTokens,
      missingNumbers: numbersOf(claim),
      negationConflict: false,
      evidence: '',
      warnings: ['no source passage was supplied; supply quote/abstract/full text to judge support'],
    }
  }
  const quoteSet = new Set(claimTerms(quote))
  const missingTerms = claimTokens.filter((term) => !quoteSet.has(term))
  const overlap = (claimTokens.length - missingTerms.length) / claimTokens.length
  const quoteNumbers = new Set(numbersOf(quote))
  const missingNumbers = numbersOf(claim).filter((number) => !quoteNumbers.has(number))
  const negationConflict = hasNegation(claim) !== hasNegation(quote)
  if (missingNumbers.length > 0) warnings.push(`claim numbers not found in the passage: ${missingNumbers.join(', ')}`)
  if (negationConflict) warnings.push('the claim and the passage disagree on negation; review manually')
  const verdict = negationConflict
    ? 'contradicted'
    : overlap >= minOverlap && missingNumbers.length === 0
      ? 'supported'
      : overlap >= 0.5
        ? 'partial'
        : 'unsupported'
  return {
    verdict,
    overlap: Math.round(overlap * 1000) / 1000,
    claimTerms: claimTokens,
    missingTerms: missingTerms.slice(0, 20),
    missingNumbers,
    negationConflict,
    evidence: String(quote).trim().slice(0, 600),
    warnings,
  }
}

export function makeClaimSupportTool(runtime: CiteVerifyRuntime) {
  return defineTool({
    name: 'cite_claim_support',
    description: [
      'Check whether a cited source supports a sentence (dsh-cite-verify).',
      '',
      'Pass the claim and the source passage (`quote`). A citation id (doi/pmid/arxiv/bibtex) is optional:',
      'when supplied, the resolved record is returned as citation metadata, but the passage — not the metadata —',
      'is the evidence for support. Without a passage the verdict is `unchecked`, never `supported`.',
      'This tool is deterministic: it reports overlap, missing terms, missing numbers and negation conflict;',
      'it does not call a model and does not edit files.',
    ].join('\n'),
    parameters: {
      claim: { type: 'string', description: 'The sentence whose support is being checked.', required: true },
      quote: { type: 'string', description: 'The source passage (abstract, paragraph, full-text excerpt).' },
      doi: { type: 'string', description: 'Optional DOI, resolved for citation metadata.' },
      pmid: { type: 'string', description: 'Optional PubMed id.' },
      arxiv: { type: 'string', description: 'Optional arXiv id.' },
      bibtex: { type: 'string', description: 'Optional BibTeX entry.' },
      minOverlap: { type: 'number', description: 'Fraction of claim terms required for supported (default 0.8).' },
    },
    output: {
      schema: OUTCOME_SCHEMA,
      render: (_args, value) => {
        if (!value.ok) return [{ type: 'text', text: `cite_claim_support failed (${value.error?.code ?? 'error'}): ${value.error?.message ?? ''}` }]
        const lines = [`cite_claim_support: ${value.verdict} (overlap ${Math.round((value.overlap ?? 0) * 100)}%)`]
        if (value.missingNumbers?.length) lines.push(`  missing numbers: ${value.missingNumbers.join(', ')}`)
        if (value.negationConflict) lines.push('  negation conflict: yes')
        if (value.citation) lines.push(`  citation: ${value.citation.provider} ${value.citation.title ?? ''}`.trim())
        for (const warning of value.warnings ?? []) lines.push(`  warning: ${warning}`)
        return [{ type: 'text', text: lines.join('\n') }]
      },
    },
    isConcurrencySafe: () => true,
    async execute(args) {
      try {
        let citation
        const hasCitation = [args.doi, args.pmid, args.arxiv, args.bibtex].some((value) => typeof value === 'string' && value.trim())
        if (hasCitation) {
          const verified = await runtime.verify({
            ...(args.doi === undefined ? {} : { doi: args.doi }),
            ...(args.pmid === undefined ? {} : { pmid: args.pmid }),
            ...(args.arxiv === undefined ? {} : { arxiv: args.arxiv }),
            ...(args.bibtex === undefined ? {} : { bibtex: args.bibtex }),
          }, { persist: false })
          citation = verified.resolved === undefined
            ? undefined
            : { ...verified.resolved, authors: [...verified.resolved.authors] }
        }
        const source = args.quote ?? citation?.abstract
        const evaluation = evaluateClaimSupport(args.claim, source, args.minOverlap ?? 0.8)
        if (args.quote === undefined && citation?.abstract !== undefined) {
          evaluation.warnings.push('no quote was supplied; used the provider abstract as the passage')
        }
        return {
          ok: true,
          ...evaluation,
          ...(citation === undefined ? {} : { citation }),
        }
      } catch (error) {
        return {
          ok: false,
          error: { code: 'CLAIM_SUPPORT_FAILED', message: String((error as Error)?.message ?? error) },
        }
      }
    },
  })
}
