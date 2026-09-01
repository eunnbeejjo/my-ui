import * as React from 'react'
import { cn } from '../../lib/utils'

export interface SelectOption {
  label: string
  value: string
  disabled?: boolean
}

export interface SelectProps {
  options: SelectOption[]
  value?: string
  onChange?: (value: string) => void
  placeholder?: string
  label?: string
  errorMessage?: string
  isError?: boolean
  disabled?: boolean
  className?: string
}

function firstEnabledIndex(options: SelectOption[]) {
  return options.findIndex((option) => !option.disabled)
}

function lastEnabledIndex(options: SelectOption[]) {
  for (let i = options.length - 1; i >= 0; i--) {
    if (!options[i].disabled) return i
  }
  return -1
}

function ChevronIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path d="M6 9l6 6 6-6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}

export function Select({
  options,
  value,
  onChange,
  placeholder = '선택하세요',
  label,
  errorMessage,
  isError = false,
  disabled = false,
  className,
}: SelectProps) {
  const [open, setOpen] = React.useState(false)
  const [activeIndex, setActiveIndex] = React.useState(-1)

  const wrapperRef = React.useRef<HTMLDivElement>(null)
  const triggerRef = React.useRef<HTMLButtonElement>(null)

  const generatedId = React.useId()
  const triggerId = `${generatedId}-trigger`
  const listboxId = `${generatedId}-listbox`
  const labelId = `${generatedId}-label`
  const errorId = `${generatedId}-error`
  const optionId = (index: number) => `${generatedId}-option-${index}`

  const invalid = isError || Boolean(errorMessage)
  const selectedOption = options.find((option) => option.value === value)

  function openDropdown() {
    const selectedIndex = options.findIndex((option) => option.value === value)
    setActiveIndex(selectedIndex >= 0 ? selectedIndex : firstEnabledIndex(options))
    setOpen(true)
  }

  React.useEffect(() => {
    if (!open) return

    function handleMouseDown(event: MouseEvent) {
      if (wrapperRef.current && !wrapperRef.current.contains(event.target as Node)) {
        setOpen(false)
      }
    }

    document.addEventListener('mousedown', handleMouseDown)
    return () => document.removeEventListener('mousedown', handleMouseDown)
  }, [open])

  function moveActive(delta: number) {
    if (activeIndex === -1) {
      const idx = delta > 0 ? firstEnabledIndex(options) : lastEnabledIndex(options)
      if (idx !== -1) setActiveIndex(idx)
      return
    }

    let idx = activeIndex
    while (true) {
      idx += delta
      if (idx < 0 || idx >= options.length) return
      if (!options[idx].disabled) {
        setActiveIndex(idx)
        return
      }
    }
  }

  function commitActive() {
    const option = options[activeIndex]
    if (!option || option.disabled) return
    onChange?.(option.value)
    setOpen(false)
    triggerRef.current?.focus()
  }

  function selectOption(option: SelectOption, index: number) {
    if (option.disabled) return
    onChange?.(option.value)
    setActiveIndex(index)
    setOpen(false)
    triggerRef.current?.focus()
  }

  function handleTriggerKeyDown(event: React.KeyboardEvent<HTMLButtonElement>) {
    switch (event.key) {
      case 'ArrowDown':
        event.preventDefault()
        if (!open) openDropdown()
        else moveActive(1)
        break
      case 'ArrowUp':
        event.preventDefault()
        if (!open) openDropdown()
        else moveActive(-1)
        break
      case 'Enter':
      case ' ':
        event.preventDefault()
        if (!open) openDropdown()
        else commitActive()
        break
      case 'Escape':
        if (open) {
          event.preventDefault()
          setOpen(false)
        }
        break
      case 'Tab':
        if (open) setOpen(false)
        break
      default:
        break
    }
  }

  function handleBlur(event: React.FocusEvent<HTMLDivElement>) {
    const next = event.relatedTarget as Node | null
    if (!next || !wrapperRef.current?.contains(next)) {
      setOpen(false)
    }
  }

  return (
    <div className="w-full">
      {label && (
        <label id={labelId} htmlFor={triggerId} className="mb-1.5 block text-sm font-medium text-gray-900">
          {label}
        </label>
      )}

      <div ref={wrapperRef} className="relative" onBlur={handleBlur}>
        <button
          ref={triggerRef}
          type="button"
          id={triggerId}
          role="combobox"
          aria-haspopup="listbox"
          aria-expanded={open}
          aria-controls={listboxId}
          aria-activedescendant={open && activeIndex >= 0 ? optionId(activeIndex) : undefined}
          aria-invalid={invalid || undefined}
          aria-describedby={errorMessage ? errorId : undefined}
          disabled={disabled}
          onClick={() => (open ? setOpen(false) : openDropdown())}
          onKeyDown={handleTriggerKeyDown}
          className={cn(
            'flex h-10 w-full items-center justify-between rounded-md border bg-white px-3 py-2 text-sm text-gray-900 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50',
            invalid
              ? 'border-red-500 focus-visible:ring-red-500'
              : 'border-gray-300 focus-visible:ring-blue-500',
            className,
          )}
        >
          <span className={cn('truncate', !selectedOption && 'text-gray-400')}>
            {selectedOption ? selectedOption.label : placeholder}
          </span>
          <ChevronIcon className={cn('h-4 w-4 shrink-0 text-gray-400 transition-transform', open && 'rotate-180')} />
        </button>

        <ul
          id={listboxId}
          role="listbox"
          aria-labelledby={label ? labelId : undefined}
          tabIndex={-1}
          className={cn(
            'absolute z-10 mt-1 max-h-60 w-full origin-top overflow-auto rounded-md border border-gray-200 bg-white py-1 shadow-lg transition-all duration-150 ease-out',
            open ? 'visible scale-100 opacity-100' : 'invisible scale-95 opacity-0 pointer-events-none',
          )}
        >
          {options.length === 0 && <li className="px-3 py-2 text-sm text-gray-400">옵션이 없습니다</li>}
          {options.map((option, index) => (
            <li
              key={option.value}
              id={optionId(index)}
              role="option"
              aria-selected={option.value === value}
              aria-disabled={option.disabled || undefined}
              onMouseEnter={() => !option.disabled && setActiveIndex(index)}
              onClick={() => selectOption(option, index)}
              className={cn(
                'cursor-pointer select-none truncate px-3 py-2 text-sm text-gray-900',
                option.disabled && 'cursor-not-allowed text-gray-400',
                !option.disabled && index === activeIndex && 'bg-blue-50 text-blue-700',
                !option.disabled && option.value === value && 'font-medium',
              )}
            >
              {option.label}
            </li>
          ))}
        </ul>
      </div>

      {errorMessage && (
        <p id={errorId} className="mt-1.5 text-sm text-red-600">
          {errorMessage}
        </p>
      )}
    </div>
  )
}
