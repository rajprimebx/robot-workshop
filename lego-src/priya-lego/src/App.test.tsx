import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { beforeEach, describe, expect, it, vi } from 'vitest'
import App from './App'

beforeEach(() => {
  localStorage.clear()
  window.location.hash = '#/'
  vi.stubGlobal('speechSynthesis', {
    cancel: vi.fn(),
    speak: vi.fn(),
    getVoices: () => [],
  })
})

describe('Priya brick book', () => {
  it('shows picture cards for all three kits', async () => {
    const user = userEvent.setup()
    render(<App />)
    await user.click(screen.getByRole('button', { name: 'Start' }))
    expect(screen.getByRole('heading', { name: "Priya's Brick Book" })).toBeInTheDocument()
    expect(screen.getByText('Big Mega Bloks')).toBeInTheDocument()
    expect(screen.getByText('DUPLO & Gears')).toBeInTheDocument()
    expect(screen.getByText('Little Bricks')).toBeInTheDocument()
    expect(screen.getByRole('button', { name: /Rainbow Rocket/i })).toBeInTheDocument()
  })

  it('opens a manual step with find-these-blocks and giant controls', async () => {
    const user = userEvent.setup()
    render(<App />)
    await user.click(screen.getByRole('button', { name: 'Start' }))
    await user.click(screen.getByRole('button', { name: /Ice Castle Tower/i }))
    expect(screen.getByLabelText('Find these blocks')).toBeInTheDocument()
    expect(screen.getByRole('button', { name: /Hear again/i })).toBeInTheDocument()
    expect(screen.getByRole('button', { name: /Next/i })).toBeInTheDocument()
    expect(screen.getByLabelText('Step 1')).toBeInTheDocument()
  })
})
