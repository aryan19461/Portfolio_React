import { describe, it, expect } from 'vitest'
import { render, screen } from '@testing-library/react'
import SdgBadges from '../components/SdgBadges'
import { goals, initiatives } from '../data/sdgs'

describe('SDG evidence', () => {
  it('provides supporting work for each featured goal', () => {
    expect(initiatives.map((item) => item.goal)).toEqual([4, 9, 16])
    for (const item of initiatives) {
      expect(goals[item.goal].title).toBeTruthy()
      expect(item.evidence.length).toBeGreaterThan(0)
      expect(item.evidence.every(({ href }) => /^https:\/\/|^#publications$/.test(href))).toBe(true)
    }
  })
  it('creates accessible links to goal cards', () => {
    render(<SdgBadges goals={[4, 9, 16]} />)
    expect(screen.getByRole('link', { name: 'SDG 4' })).toHaveAttribute('href', '#sdg-4')
    expect(screen.getByRole('link', { name: 'SDG 9' })).toHaveAttribute('href', '#sdg-9')
    expect(screen.getByRole('link', { name: 'SDG 16' })).toHaveAttribute('href', '#sdg-16')
  })
})
