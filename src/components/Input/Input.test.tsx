import { createRef } from 'react'
import { fireEvent, render, screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import { Input } from './Input'

describe('Input', () => {
  it('renders and accepts user input', () => {
    render(<Input label="Email" />)
    const input = screen.getByLabelText('Email') as HTMLInputElement

    fireEvent.change(input, { target: { value: 'hello@example.com' } })
    expect(input.value).toBe('hello@example.com')
  })

  it('connects the label to the input via htmlFor/id', () => {
    render(<Input label="Email" />)
    const input = screen.getByLabelText('Email')
    const label = screen.getByText('Email')

    expect(label.tagName).toBe('LABEL')
    expect(label).toHaveAttribute('for', input.id)
  })

  it('renders helperText in gray when there is no error', () => {
    render(<Input label="Email" helperText="가입에 사용할 이메일 주소를 입력하세요." />)
    const helper = screen.getByText('가입에 사용할 이메일 주소를 입력하세요.')

    expect(helper).toBeInTheDocument()
    expect(helper.className).toContain('text-gray-500')
  })

  it('shows errorMessage instead of helperText, in red, when both are provided', () => {
    render(
      <Input
        label="Email"
        helperText="가입에 사용할 이메일 주소를 입력하세요."
        errorMessage="올바른 이메일 형식이 아닙니다."
      />,
    )

    expect(screen.queryByText('가입에 사용할 이메일 주소를 입력하세요.')).not.toBeInTheDocument()
    const error = screen.getByText('올바른 이메일 형식이 아닙니다.')
    expect(error.className).toContain('text-red-600')
  })

  it('applies the red border styles when isError is true', () => {
    render(<Input label="Email" isError />)
    const input = screen.getByLabelText('Email')
    expect(input.className).toContain('border-red-500')
  })

  it('sets aria-invalid and aria-describedby pointing to the error message', () => {
    render(<Input label="Email" errorMessage="올바른 이메일 형식이 아닙니다." />)
    const input = screen.getByLabelText('Email')
    const error = screen.getByText('올바른 이메일 형식이 아닙니다.')

    expect(input).toHaveAttribute('aria-invalid', 'true')
    expect(input).toHaveAttribute('aria-describedby', error.id)
  })

  it('sets aria-describedby pointing to helperText when there is no error', () => {
    render(<Input label="Email" helperText="도움말" />)
    const input = screen.getByLabelText('Email')
    const helper = screen.getByText('도움말')

    expect(input).not.toHaveAttribute('aria-invalid')
    expect(input).toHaveAttribute('aria-describedby', helper.id)
  })

  it('omits aria-describedby when there is no helperText or errorMessage', () => {
    render(<Input label="Email" />)
    expect(screen.getByLabelText('Email')).not.toHaveAttribute('aria-describedby')
  })

  it('renders left and right icons', () => {
    render(
      <Input
        label="Email"
        leftIcon={<span data-testid="left-icon" />}
        rightIcon={<span data-testid="right-icon" />}
      />,
    )

    expect(screen.getByTestId('left-icon')).toBeInTheDocument()
    expect(screen.getByTestId('right-icon')).toBeInTheDocument()
  })

  it('forwards the ref to the underlying input element', () => {
    const ref = createRef<HTMLInputElement>()
    render(<Input label="Email" ref={ref} />)

    expect(ref.current).toBeInstanceOf(HTMLInputElement)
  })
})
