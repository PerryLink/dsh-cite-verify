/**
 * Provider abstracts feed claim support when the caller has no passage.
 * @module test/abstract.spec
 */
import { describe, expect, it } from 'vitest'
import { parseArxiv, parseCrossref } from '../src/providers.ts'
import { makeClaimSupportTool } from '../src/tools/claim-support.ts'

describe('provider abstracts', () => {
  it('parses a Crossref JATS abstract into plain text', () => {
    const body = JSON.stringify({
      message: {
        DOI: '10.1000/example',
        title: ['Example'],
        author: [],
        abstract: '<jats:p>We show a <jats:bold>32%</jats:bold> reduction.</jats:p>',
      },
    })
    const record = parseCrossref(body, '10.1000/example')
    expect(record.abstract).toContain('32%')
    expect(record.abstract).not.toContain('<jats:')
  })

  it('parses an arXiv summary', () => {
    const body = '<feed><entry><title>Example</title><summary>We show a 32% reduction.</summary></entry></feed>'
    const record = parseArxiv(body, '2401.00001')
    expect(record.abstract).toContain('32%')
  })

  it('falls back to the provider abstract when quote is absent', async () => {
    const runtime = {
      async verify() {
        return {
          ok: true,
          status: 'ok',
          notFound: false,
          lookupError: false,
          checks: [],
          warnings: [],
          resolved: {
            provider: 'crossref',
            title: 'Example',
            authors: [],
            abstract: 'The drug reduced mortality by 32 percent compared with placebo.',
          },
        }
      },
    }
    const tool = makeClaimSupportTool(runtime as never)
    const result = await tool.execute(
      { claim: 'The drug reduced mortality by 32 percent.', doi: '10.1000/example' },
      {} as never,
    ) as { verdict: string; warnings: string[] }
    expect(result.verdict).toBe('supported')
    expect(result.warnings).toContain('no quote was supplied; used the provider abstract as the passage')
  })

  it('resolves citation metadata without persisting evidence', async () => {
    let seenOptions: Record<string, unknown> | undefined
    const runtime = {
      async verify(_input: unknown, options?: Record<string, unknown>) {
        seenOptions = options
        return {
          ok: true,
          status: 'ok',
          notFound: false,
          lookupError: false,
          checks: [],
          warnings: [],
          resolved: { provider: 'crossref', title: 'Example', authors: [], abstract: 'A 32% reduction.' },
        }
      },
    }
    const tool = makeClaimSupportTool(runtime as never)
    await tool.execute({ claim: 'A 32% reduction was reported.', doi: '10.1000/example' }, {} as never)
    expect(seenOptions).toEqual({ persist: false })
  })
})
