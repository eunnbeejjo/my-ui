import { useState } from 'react'
import type { Meta, StoryObj } from '@storybook/react'
import { Select, type SelectOption } from './Select'

const fruitOptions: SelectOption[] = [
  { label: 'Apple', value: 'apple' },
  { label: 'Banana', value: 'banana' },
  { label: 'Cherry', value: 'cherry' },
  { label: 'Durian (품절)', value: 'durian', disabled: true },
  { label: 'Elderberry', value: 'elderberry' },
]

const meta = {
  title: 'Components/Select',
  component: Select,
  parameters: {
    layout: 'centered',
  },
  tags: ['autodocs'],
  args: {
    options: fruitOptions,
    label: 'Fruit',
    placeholder: '과일을 선택하세요',
  },
  decorators: [
    (Story) => (
      <div className="w-72">
        <Story />
      </div>
    ),
  ],
} satisfies Meta<typeof Select>

export default meta

type Story = StoryObj<typeof meta>

function ControlledSelect(props: React.ComponentProps<typeof Select>) {
  const [value, setValue] = useState(props.value)
  return <Select {...props} value={value} onChange={setValue} />
}

export const Playground: Story = {
  render: (args) => <ControlledSelect {...args} />,
}

export const WithSelectedValue: Story = {
  render: (args) => <ControlledSelect {...args} value="banana" />,
}

export const WithError: Story = {
  render: (args) => <ControlledSelect {...args} isError errorMessage="과일을 선택해주세요." />,
}

export const Disabled: Story = {
  render: (args) => <ControlledSelect {...args} disabled value="apple" />,
}

export const NoOptions: Story = {
  render: (args) => <ControlledSelect {...args} options={[]} />,
}
