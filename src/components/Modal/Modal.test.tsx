import { useState } from 'react'
import { fireEvent, render, screen } from '@testing-library/react'
import { describe, expect, it, vi } from 'vitest'
import { Modal } from './Modal'

function Harness({ closeOnOverlayClick }: { closeOnOverlayClick?: boolean }) {
  const [isOpen, setIsOpen] = useState(false)
  return (
    <div>
      <button onClick={() => setIsOpen(true)}>Open</button>
      <Modal
        isOpen={isOpen}
        onClose={() => setIsOpen(false)}
        title="Test Modal"
        closeOnOverlayClick={closeOnOverlayClick}
      >
        <button>Inside 1</button>
        <button>Inside 2</button>
      </Modal>
    </div>
  )
}

describe('Modal', () => {
  it('renders nothing when isOpen is false', () => {
    render(
      <Modal isOpen={false} onClose={vi.fn()}>
        content
      </Modal>,
    )
    expect(screen.queryByRole('dialog')).not.toBeInTheDocument()
  })

  it('renders the dialog with correct ARIA attributes when open', () => {
    render(
      <Modal isOpen onClose={vi.fn()} title="Title" description="Description">
        content
      </Modal>,
    )

    const dialog = screen.getByRole('dialog')
    const titleEl = screen.getByText('Title')
    const descriptionEl = screen.getByText('Description')

    expect(dialog).toHaveAttribute('aria-modal', 'true')
    expect(dialog).toHaveAttribute('aria-labelledby', titleEl.id)
    expect(dialog).toHaveAttribute('aria-describedby', descriptionEl.id)
  })

  it('calls onClose when the overlay is clicked', () => {
    const handleClose = vi.fn()
    render(
      <Modal isOpen onClose={handleClose}>
        content
      </Modal>,
    )

    const overlay = screen.getByRole('dialog').parentElement as HTMLElement
    fireEvent.click(overlay)
    expect(handleClose).toHaveBeenCalledTimes(1)
  })

  it('does not call onClose when clicking inside the modal content', () => {
    const handleClose = vi.fn()
    render(
      <Modal isOpen onClose={handleClose}>
        <button>Inside</button>
      </Modal>,
    )

    fireEvent.click(screen.getByText('Inside'))
    expect(handleClose).not.toHaveBeenCalled()
  })

  it('does not call onClose on overlay click when closeOnOverlayClick is false', () => {
    const handleClose = vi.fn()
    render(
      <Modal isOpen onClose={handleClose} closeOnOverlayClick={false}>
        content
      </Modal>,
    )

    const overlay = screen.getByRole('dialog').parentElement as HTMLElement
    fireEvent.click(overlay)
    expect(handleClose).not.toHaveBeenCalled()
  })

  it('calls onClose when the close button is clicked', () => {
    const handleClose = vi.fn()
    render(
      <Modal isOpen onClose={handleClose} title="Title">
        content
      </Modal>,
    )

    fireEvent.click(screen.getByRole('button', { name: '닫기' }))
    expect(handleClose).toHaveBeenCalledTimes(1)
  })

  it('calls onClose when Escape is pressed', () => {
    const handleClose = vi.fn()
    render(
      <Modal isOpen onClose={handleClose}>
        content
      </Modal>,
    )

    fireEvent.keyDown(document, { key: 'Escape' })
    expect(handleClose).toHaveBeenCalledTimes(1)
  })

  it('locks body scroll while open and restores it when closed', () => {
    const { rerender } = render(
      <Modal isOpen onClose={vi.fn()}>
        content
      </Modal>,
    )
    expect(document.body.style.overflow).toBe('hidden')

    rerender(
      <Modal isOpen={false} onClose={vi.fn()}>
        content
      </Modal>,
    )
    expect(document.body.style.overflow).toBe('')
  })

  it('moves focus into the dialog when opened and restores it on close', () => {
    render(<Harness />)

    const openButton = screen.getByText('Open')
    openButton.focus()
    fireEvent.click(openButton)

    expect(document.activeElement).toBe(screen.getByRole('dialog'))

    fireEvent.keyDown(document, { key: 'Escape' })
    expect(document.activeElement).toBe(openButton)
  })

  it('traps Tab focus within the modal', () => {
    render(<Harness />)
    fireEvent.click(screen.getByText('Open'))

    const closeButton = screen.getByRole('button', { name: '닫기' })
    const insideTwo = screen.getByText('Inside 2')

    insideTwo.focus()
    fireEvent.keyDown(document, { key: 'Tab' })
    expect(document.activeElement).toBe(closeButton)

    closeButton.focus()
    fireEvent.keyDown(document, { key: 'Tab', shiftKey: true })
    expect(document.activeElement).toBe(insideTwo)
  })
})
