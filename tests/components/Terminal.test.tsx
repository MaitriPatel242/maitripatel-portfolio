import { render, screen, waitFor } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, it, expect, vi } from 'vitest'
import Terminal from '@/components/Terminal'

describe('Terminal', () => {
  it('boots with portfolio OS message', async () => {
    render(<Terminal />)
    await waitFor(() => {
      expect(screen.getByText(/Maitri Portfolio OS/)).toBeInTheDocument()
    })
  })

  it('shows terminal title', () => {
    render(<Terminal />)
    expect(screen.getByText(/maitri@portfolio — terminal/)).toBeInTheDocument()
  })

  it('runs whoami command', async () => {
    const user = userEvent.setup()
    render(<Terminal />)
    await waitFor(() => {
      expect(screen.getByLabelText('Terminal input')).toBeInTheDocument()
    })
    const input = screen.getByLabelText('Terminal input')
    await user.type(input, 'whoami{Enter}')
    await waitFor(() => {
      expect(screen.getByText(/Maitri Patel — Software Developer/)).toBeInTheDocument()
    })
  })

  it('clears terminal', async () => {
    const user = userEvent.setup()
    render(<Terminal />)
    await waitFor(() => {
      expect(screen.getByLabelText('Terminal input')).toBeInTheDocument()
    })
    const input = screen.getByLabelText('Terminal input')
    await user.type(input, 'clear{Enter}')
    await waitFor(() => {
      expect(screen.queryByText(/Maitri Portfolio OS/)).not.toBeInTheDocument()
    })
  })
})
