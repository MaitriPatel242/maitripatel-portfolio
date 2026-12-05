import { render, screen } from '@testing-library/react'
import { describe, it, expect } from 'vitest'
import Footer from '@/components/Footer'

describe('Footer', () => {
  it('renders copyright with name', () => {
    render(<Footer />)
    expect(screen.getByText(/Maitri Patel/)).toBeInTheDocument()
  })
})
