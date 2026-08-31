import type { Meta, StoryObj } from '@storybook/react'
import { Badge, type BadgeSize, type BadgeVariant } from './Badge'

const variants: BadgeVariant[] = ['default', 'primary', 'success', 'warning', 'destructive', 'outline']
const sizes: BadgeSize[] = ['sm', 'md']

const meta = {
  title: 'Components/Badge',
  component: Badge,
  parameters: {
    layout: 'centered',
  },
  tags: ['autodocs'],
  argTypes: {
    variant: {
      control: 'select',
      options: variants,
    },
    size: {
      control: 'select',
      options: sizes,
    },
  },
  args: {
    children: 'Badge',
    variant: 'default',
    size: 'md',
    dot: false,
  },
} satisfies Meta<typeof Badge>

export default meta

type Story = StoryObj<typeof meta>

export const Playground: Story = {}

export const AllVariants: Story = {
  render: (args) => (
    <div className="flex flex-wrap items-center gap-3">
      {variants.map((variant) => (
        <Badge key={variant} {...args} variant={variant}>
          {variant}
        </Badge>
      ))}
    </div>
  ),
}

export const AllSizes: Story = {
  render: (args) => (
    <div className="flex flex-wrap items-center gap-3">
      {sizes.map((size) => (
        <Badge key={size} {...args} size={size}>
          {size}
        </Badge>
      ))}
    </div>
  ),
}

export const AllVariantSizeCombinations: Story = {
  render: (args) => (
    <div className="flex flex-col gap-3">
      {variants.map((variant) => (
        <div key={variant} className="flex flex-wrap items-center gap-3">
          {sizes.map((size) => (
            <Badge key={size} {...args} variant={variant} size={size}>
              {variant} / {size}
            </Badge>
          ))}
        </div>
      ))}
    </div>
  ),
}

export const WithDot: Story = {
  args: {
    dot: true,
  },
}

export const AllVariantsWithDot: Story = {
  render: (args) => (
    <div className="flex flex-wrap items-center gap-3">
      {variants.map((variant) => (
        <Badge key={variant} {...args} variant={variant} dot>
          {variant}
        </Badge>
      ))}
    </div>
  ),
}
