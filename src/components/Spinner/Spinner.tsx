import { cn } from '../../lib/utils'

export type SpinnerSize = 'sm' | 'md' | 'lg'
export type SpinnerColor = 'primary' | 'white' | 'gray'

export interface SpinnerProps {
  size?: SpinnerSize
  color?: SpinnerColor
  /** screen reader용 텍스트로 role="status" 엘리먼트의 aria-label에 사용됩니다. */
  label?: string
  className?: string
}

const sizeStyles: Record<SpinnerSize, string> = {
  sm: 'h-4 w-4',
  md: 'h-6 w-6',
  lg: 'h-8 w-8',
}

const colorStyles: Record<SpinnerColor, string> = {
  primary: 'text-blue-600',
  white: 'text-white',
  gray: 'text-gray-500',
}

export function Spinner({ size = 'md', color = 'primary', label = '로딩 중', className }: SpinnerProps) {
  return (
    <div role="status" aria-label={label} className={cn('inline-flex', className)}>
      <svg
        className={cn('animate-spin', sizeStyles[size], colorStyles[color])}
        xmlns="http://www.w3.org/2000/svg"
        fill="none"
        viewBox="0 0 24 24"
        aria-hidden="true"
      >
        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
        <path
          className="opacity-75"
          fill="currentColor"
          d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z"
        />
      </svg>
    </div>
  )
}
