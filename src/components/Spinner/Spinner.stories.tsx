import type { Meta, StoryObj } from '@storybook/react'
import { Spinner, type SpinnerColor, type SpinnerSize } from './Spinner'

const sizes: SpinnerSize[] = ['sm', 'md', 'lg']
const colors: SpinnerColor[] = ['primary', 'white', 'gray']

const meta = {
  title: 'Components/Spinner',
  component: Spinner,
  parameters: {
    layout: 'centered',
  },
  tags: ['autodocs'],
  argTypes: {
    size: {
      control: 'select',
      options: sizes,
    },
    color: {
      control: 'select',
      options: colors,
    },
  },
  args: {
    size: 'md',
    color: 'primary',
  },
} satisfies Meta<typeof Spinner>

export default meta

type Story = StoryObj<typeof meta>

export const Playground: Story = {}

export const AllSizes: Story = {
  render: (args) => (
    <div className="flex items-center gap-4">
      {sizes.map((size) => (
        <Spinner key={size} {...args} size={size} />
      ))}
    </div>
  ),
}

export const AllColors: Story = {
  render: (args) => (
    <div className="flex items-center gap-4 rounded-md bg-gray-800 p-4">
      {colors.map((color) => (
        <Spinner key={color} {...args} color={color} />
      ))}
    </div>
  ),
}

export const AllSizeColorCombinations: Story = {
  render: (args) => (
    <div className="flex flex-col gap-4 rounded-md bg-gray-800 p-4">
      {colors.map((color) => (
        <div key={color} className="flex items-center gap-4">
          {sizes.map((size) => (
            <Spinner key={size} {...args} color={color} size={size} />
          ))}
        </div>
      ))}
    </div>
  ),
}

export const CustomLabel: Story = {
  args: {
    label: '결제 처리 중',
  },
}
