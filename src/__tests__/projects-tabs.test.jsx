import { describe, it, expect } from 'vitest'
import { render, screen, fireEvent } from '@testing-library/react'
import Projects from '../components/Projects'

describe('Projects tabs', () => {
  it('switches categories and displays relevant SDG badges', async () => {
    render(<Projects />)
    expect(screen.getByText('Electric Vehicles Market Size Analysis')).toBeInTheDocument()
    fireEvent.click(screen.getByRole('tab', { name: /Machine Learning/ }))
    expect(await screen.findByText(/Deepfake Detection/)).toBeInTheDocument()
    expect(screen.getByRole('link', { name: 'SDG 16' })).toHaveAttribute('href', '#sdg-16')
    fireEvent.click(screen.getByRole('tab', { name: /Web Development/ }))
    expect(await screen.findByText('Modern BlackBoard')).toBeInTheDocument()
    expect(screen.getByRole('link', { name: 'SDG 4' })).toHaveAttribute('href', '#sdg-4')
  })
})
