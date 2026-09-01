import { useState } from 'react'
import { fireEvent, render, screen } from '@testing-library/react'
import { describe, expect, it, vi } from 'vitest'
import { Select, type SelectOption } from './Select'

const options: SelectOption[] = [
  { label: 'Apple', value: 'apple' },
  { label: 'Banana', value: 'banana', disabled: true },
  { label: 'Cherry', value: 'cherry' },
]

function ControlledSelect(props: Omit<React.ComponentProps<typeof Select>, 'value' | 'onChange'> & {
  onChange?: (value: string) => void
}) {
  const [value, setValue] = useState<string | undefined>(undefined)
  return (
    <Select
      {...props}
      value={value}
      onChange={(next) => {
        setValue(next)
        props.onChange?.(next)
      }}
    />
  )
}

describe('Select', () => {
  it('renders the label and placeholder when nothing is selected', () => {
    render(<Select options={options} label="Fruit" placeholder="과일을 선택하세요" />)

    expect(screen.getByText('Fruit')).toBeInTheDocument()
    expect(screen.getByRole('combobox')).toHaveTextContent('과일을 선택하세요')
  })

  it('opens the listbox when the trigger is clicked', () => {
    render(<Select options={options} label="Fruit" />)
    const combobox = screen.getByRole('combobox')

    expect(combobox).toHaveAttribute('aria-expanded', 'false')
    fireEvent.click(combobox)
    expect(combobox).toHaveAttribute('aria-expanded', 'true')
    expect(screen.getByRole('option', { name: 'Apple' })).toBeInTheDocument()
  })

  it('closes the listbox when clicking outside', () => {
    render(<Select options={options} label="Fruit" />)
    const combobox = screen.getByRole('combobox')

    fireEvent.click(combobox)
    expect(combobox).toHaveAttribute('aria-expanded', 'true')

    fireEvent.mouseDown(document.body)
    expect(combobox).toHaveAttribute('aria-expanded', 'false')
  })

  it('selects an option on click and calls onChange', () => {
    const handleChange = vi.fn()
    render(<ControlledSelect options={options} label="Fruit" onChange={handleChange} />)
    const combobox = screen.getByRole('combobox')

    fireEvent.click(combobox)
    fireEvent.click(screen.getByRole('option', { name: 'Cherry' }))

    expect(handleChange).toHaveBeenCalledWith('cherry')
    expect(combobox).toHaveAttribute('aria-expanded', 'false')
    expect(combobox).toHaveTextContent('Cherry')
  })

  it('does not select a disabled option', () => {
    const handleChange = vi.fn()
    render(<ControlledSelect options={options} label="Fruit" onChange={handleChange} />)
    const combobox = screen.getByRole('combobox')

    fireEvent.click(combobox)
    fireEvent.click(screen.getByRole('option', { name: 'Banana' }))

    expect(handleChange).not.toHaveBeenCalled()
    expect(combobox).toHaveAttribute('aria-expanded', 'true')
  })

  it('opens with ArrowDown, moves the active option, and commits with Enter', () => {
    const handleChange = vi.fn()
    render(<ControlledSelect options={options} label="Fruit" onChange={handleChange} />)
    const combobox = screen.getByRole('combobox')

    fireEvent.keyDown(combobox, { key: 'ArrowDown' })
    expect(combobox).toHaveAttribute('aria-expanded', 'true')
    let activeId = combobox.getAttribute('aria-activedescendant')
    expect(screen.getByRole('option', { name: 'Apple' })).toHaveAttribute('id', activeId)

    // Banana is disabled, so ArrowDown should skip it and land on Cherry.
    fireEvent.keyDown(combobox, { key: 'ArrowDown' })
    activeId = combobox.getAttribute('aria-activedescendant')
    expect(screen.getByRole('option', { name: 'Cherry' })).toHaveAttribute('id', activeId)

    fireEvent.keyDown(combobox, { key: 'Enter' })
    expect(handleChange).toHaveBeenCalledWith('cherry')
    expect(combobox).toHaveAttribute('aria-expanded', 'false')
  })

  it('closes without selecting when Escape is pressed', () => {
    const handleChange = vi.fn()
    render(<ControlledSelect options={options} label="Fruit" onChange={handleChange} />)
    const combobox = screen.getByRole('combobox')

    fireEvent.keyDown(combobox, { key: 'ArrowDown' })
    expect(combobox).toHaveAttribute('aria-expanded', 'true')

    fireEvent.keyDown(combobox, { key: 'Escape' })
    expect(combobox).toHaveAttribute('aria-expanded', 'false')
    expect(handleChange).not.toHaveBeenCalled()
  })

  it('shows the error message and marks the trigger as invalid', () => {
    render(<Select options={options} label="Fruit" isError errorMessage="필수 항목입니다." />)
    const combobox = screen.getByRole('combobox')
    const error = screen.getByText('필수 항목입니다.')

    expect(combobox).toHaveAttribute('aria-invalid', 'true')
    expect(combobox).toHaveAttribute('aria-describedby', error.id)
  })

  it('cannot be opened when disabled', () => {
    render(<Select options={options} label="Fruit" disabled />)
    const combobox = screen.getByRole('combobox')

    expect(combobox).toBeDisabled()
    fireEvent.click(combobox)
    expect(combobox).toHaveAttribute('aria-expanded', 'false')
  })
})
