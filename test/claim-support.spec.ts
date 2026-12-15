/**
 * Claim support: deterministic comparison, no model, no file edits.
 * @module test/claim-support.spec
 */
import { describe, expect, it } from 'vitest'
import { claimTerms, evaluateClaimSupport } from '../src/tools/claim-support.ts'

describe('evaluateClaimSupport', () => {
  it('marks a passage with the same terms and numbers as supported', () => {
    const result = evaluateClaimSupport(
      'The treatment reduced mortality by 32 percent.',
      'In the trial the treatment reduced mortality by 32 percent compared with placebo.',
    )
    expect(result.verdict).toBe('supported')
    expect(result.missingNumbers).toEqual([])
  })

  it('marks a missing number as partial', () => {
    const result = evaluateClaimSupport(
      'The treatment reduced mortality by 32 percent.',
      'The treatment reduced mortality in the trial.',
    )
    expect(result.verdict).toBe('partial')
    expect(result.missingNumbers).toEqual(['32'])
  })

  it('marks low overlap as unsupported', () => {
    const result = evaluateClaimSupport('The moon is made of cheese.', 'The trial enrolled 120 adults.')
    expect(result.verdict).toBe('unsupported')
  })

  it('marks negation mismatch as contradicted', () => {
    const result = evaluateClaimSupport(
      'The drug did not reduce mortality.',
      'The drug reduced mortality by 32 percent.',
    )
    expect(result.verdict).toBe('contradicted')
    expect(result.negationConflict).toBe(true)
  })

  it('does not treat common non-negating CJK compounds as negation', () => {
    const result = evaluateClaimSupport(
      '该研究预计未来市场将增长。',
      '该研究预计市场将增长。',
    )
    expect(result.negationConflict).toBe(false)
    expect(result.verdict).not.toBe('contradicted')
  })

  it('still detects a real CJK negation', () => {
    const result = evaluateClaimSupport(
      '该药物不能降低死亡率。',
      '该药物降低死亡率。',
    )
    expect(result.negationConflict).toBe(true)
    expect(result.verdict).toBe('contradicted')
  })

  it('is unchecked without a passage', () => {
    const result = evaluateClaimSupport('The drug reduced mortality.', undefined)
    expect(result.verdict).toBe('unchecked')
    expect(result.warnings[0]).toMatch(/no source passage/)
  })

  it('adds CJK bigrams', () => {
    const terms = claimTerms('本研究降低了死亡率')
    expect(terms).toContain('死亡')
  })
})
