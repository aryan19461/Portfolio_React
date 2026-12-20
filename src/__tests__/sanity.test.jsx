import { describe, it, expect } from 'vitest'
import SectionHeader from '../components/SectionHeader'
import { dataAnalysisProjects, mlProjects, webProjects } from '../data/projects'

describe('sanity', () => {
  it('SectionHeader is a function', () => {
    expect(typeof SectionHeader).toBe('function')
  })
  it('projects lists are populated', () => {
    expect(dataAnalysisProjects.length).toBeGreaterThan(0)
    expect(mlProjects.length).toBeGreaterThan(0)
    expect(webProjects.length).toBeGreaterThan(0)
  })
})
