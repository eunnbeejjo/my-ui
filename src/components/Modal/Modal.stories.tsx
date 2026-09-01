import { useState } from 'react'
import type { Meta, StoryObj } from '@storybook/react'
import { Button } from '../Button/Button'
import { Modal, type ModalSize } from './Modal'

const meta = {
  title: 'Components/Modal',
  component: Modal,
  parameters: {
    layout: 'centered',
  },
  tags: ['autodocs'],
} satisfies Meta<typeof Modal>

export default meta

type Story = StoryObj<typeof meta>

function ModalDemo({
  size,
  withFooter = false,
  title = '알림',
  description,
  closeOnOverlayClick,
}: {
  size?: ModalSize
  withFooter?: boolean
  title?: string
  description?: string
  closeOnOverlayClick?: boolean
}) {
  const [isOpen, setIsOpen] = useState(false)

  return (
    <>
      <Button onClick={() => setIsOpen(true)}>모달 열기</Button>
      <Modal
        isOpen={isOpen}
        onClose={() => setIsOpen(false)}
        title={title}
        description={description}
        size={size}
        closeOnOverlayClick={closeOnOverlayClick}
        footer={
          withFooter ? (
            <>
              <Button variant="outline" onClick={() => setIsOpen(false)}>
                취소
              </Button>
              <Button onClick={() => setIsOpen(false)}>확인</Button>
            </>
          ) : undefined
        }
      >
        <p className="text-sm text-gray-600">모달 본문 내용이 여기에 들어갑니다.</p>
      </Modal>
    </>
  )
}

export const Playground: Story = {
  render: () => <ModalDemo description="이 작업을 계속 진행하시겠습니까?" />,
}

export const WithFooter: Story = {
  render: () => (
    <ModalDemo
      title="변경사항 저장"
      description="저장하지 않은 변경사항이 있습니다."
      withFooter
    />
  ),
}

export const SmallSize: Story = {
  render: () => <ModalDemo size="sm" title="작은 모달" />,
}

export const LargeSize: Story = {
  render: () => <ModalDemo size="lg" title="큰 모달" withFooter />,
}

export const FullSize: Story = {
  render: () => <ModalDemo size="full" title="전체 화면 모달" withFooter />,
}

export const WithoutTitle: Story = {
  render: () => <ModalDemo title={undefined} />,
}

export const OverlayClickDisabled: Story = {
  render: () => (
    <ModalDemo
      title="오버레이 클릭 비활성화"
      description="오버레이를 클릭해도 닫히지 않습니다. X 버튼이나 Escape를 사용하세요."
      closeOnOverlayClick={false}
    />
  ),
}
