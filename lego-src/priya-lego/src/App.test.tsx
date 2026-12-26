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
    expect(screen.getByLabelText('Big blocks')).toBeInTheDocument()
    expect(screen.getByLabelText('Table bricks and gears')).toBeInTheDocument()
    expect(screen.getByLabelText('Little bricks')).toBeInTheDocument()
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

  it('shows no words to read on any screen', async () => {
    const user = userEvent.setup()
    const noWords = () => expect(document.body.textContent?.replace(/[^a-z]/gi, '')).toBe('')
    const { container } = render(<App />)
    noWords()
    await user.click(screen.getByRole('button', { name: 'Start' }))
    noWords()
    await user.click(screen.getByRole('button', { name: 'Star stickers' }))
    noWords()
    await user.click(screen.getByRole('button', { name: 'Home' }))
    await user.click(screen.getByRole('button', { name: /Tall Giraffe/i }))
    noWords()
    await user.click(screen.getByRole('button', { name: 'Next' }))
    await user.click(screen.getByRole('button', { name: 'Next' }))
    expect(container.querySelector('.puzzle-page')).toBeTruthy()
    noWords()
    for (const choice of screen.getAllByRole('button', { name: /Choice/ })) await user.click(choice)
    for (let i = 0; i < 3; i += 1) await user.click(screen.getByRole('button', { name: 'Next' }))
    await user.click(screen.getByRole('button', { name: 'Done' }))
    expect(screen.getByRole('button', { name: 'Build it again' })).toBeInTheDocument()
    noWords()
  })

  it('asks for the start tap even when the page reloads in the middle of a build', () => {
    window.location.hash = '#/build/tall-giraffe/3'
    render(<App />)
    expect(screen.getByRole('button', { name: 'Start' })).toBeInTheDocument()
  })
})
