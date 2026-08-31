import * as React from 'react'
import { cn } from '../../lib/utils'

export type BadgeVariant = 'default' | 'primary' | 'success' | 'warning' | 'destructive' | 'outline'
export type BadgeSize = 'sm' | 'md'

export interface BadgeProps extends React.HTMLAttributes<HTMLSpanElement> {
  variant?: BadgeVariant
  size?: BadgeSize
  /** true면 텍스트 왼쪽에 variant 색상에 맞는 원형 dot을 표시합니다. */
  dot?: boolean
}

const baseStyles = 'inline-flex items-center rounded-full font-medium'

const variantStyles: Record<BadgeVariant, string> = {
  default: 'bg-gray-100 text-gray-800',
  primary: 'bg-blue-100 text-blue-800',
  success: 'bg-green-100 text-green-800',
  warning: 'bg-yellow-100 text-yellow-800',
  destructive: 'bg-red-100 text-red-800',
  outline: 'border border-gray-300 bg-transparent text-gray-700',
}

const sizeStyles: Record<BadgeSize, string> = {
  sm: 'gap-1 px-2 py-0.5 text-xs',
  md: 'gap-1.5 px-2.5 py-1 text-sm',
}

const dotColorStyles: Record<BadgeVariant, string> = {
  default: 'bg-gray-500',
  primary: 'bg-blue-500',
  success: 'bg-green-500',
  warning: 'bg-yellow-500',
  destructive: 'bg-red-500',
  outline: 'bg-gray-500',
}

const dotSizeStyles: Record<BadgeSize, string> = {
  sm: 'h-1.5 w-1.5',
  md: 'h-2 w-2',
}

export function Badge({
  className,
  variant = 'default',
  size = 'md',
  dot = false,
  children,
  ...props
}: BadgeProps) {
  return (
    <span className={cn(baseStyles, variantStyles[variant], sizeStyles[size], className)} {...props}>
      {dot && (
        <span
          className={cn('shrink-0 rounded-full', dotSizeStyles[size], dotColorStyles[variant])}
          aria-hidden="true"
        />
      )}
      {children}
    </span>
  )
}
