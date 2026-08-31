import type { Meta, StoryObj } from '@storybook/react'
import { Input } from './Input'

const meta = {
  title: 'Components/Input',
  component: Input,
  parameters: {
    layout: 'centered',
  },
  tags: ['autodocs'],
  args: {
    placeholder: 'Enter text',
  },
  decorators: [
    (Story) => (
      <div className="w-72">
        <Story />
      </div>
    ),
  ],
} satisfies Meta<typeof Input>

export default meta

type Story = StoryObj<typeof meta>

export const Playground: Story = {
  args: {
    label: 'Email',
  },
}

export const WithHelperText: Story = {
  args: {
    label: 'Email',
    helperText: '가입에 사용할 이메일 주소를 입력하세요.',
  },
}

export const WithError: Story = {
  args: {
    label: 'Email',
    isError: true,
    errorMessage: '올바른 이메일 형식이 아닙니다.',
    defaultValue: 'not-an-email',
  },
}

export const ErrorReplacesHelperText: Story = {
  args: {
    label: 'Email',
    helperText: '가입에 사용할 이메일 주소를 입력하세요.',
    errorMessage: '올바른 이메일 형식이 아닙니다.',
  },
}

const MailIcon = () => (
  <svg className="h-4 w-4" viewBox="0 0 24 24" fill="none" aria-hidden="true">
    <path
      d="M4 6h16v12H4V6Zm0 0 8 7 8-7"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
)

const CheckIcon = () => (
  <svg className="h-4 w-4" viewBox="0 0 24 24" fill="none" aria-hidden="true">
    <path d="M5 13l4 4L19 7" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
)

export const WithLeftIcon: Story = {
  args: {
    label: 'Email',
    leftIcon: <MailIcon />,
  },
}

export const WithRightIcon: Story = {
  args: {
    label: 'Email',
    rightIcon: <CheckIcon />,
  },
}

export const WithBothIcons: Story = {
  args: {
    label: 'Email',
    leftIcon: <MailIcon />,
    rightIcon: <CheckIcon />,
  },
}

export const WithIconsAndError: Story = {
  args: {
    label: 'Email',
    leftIcon: <MailIcon />,
    isError: true,
    errorMessage: '올바른 이메일 형식이 아닙니다.',
  },
}

export const Disabled: Story = {
  args: {
    label: 'Email',
    disabled: true,
    defaultValue: 'disabled@example.com',
  },
}

export const NoLabel: Story = {
  args: {},
}
