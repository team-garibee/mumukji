import { ActionButton, Dialog } from '@mumukji/ui';
import type { Meta, StoryObj } from '@storybook/react-vite';
import { useState } from 'react';

const meta: Meta<typeof Dialog> = {
  title: 'UI/04. Overlay/Dialog',
  component: Dialog,
  parameters: {
    layout: 'padded',
    docs: {
      description: {
        component:
          'Dialog는 패널과 구조 칸만 제공합니다. input·버튼 등은 사용하는 쪽에서 조합하고, 열림 여부는 open과 onClose로 제어합니다.',
      },
    },
  },
};

export default meta;

type Story = StoryObj<typeof Dialog>;

function DefaultExample() {
  const [open, setOpen] = useState(false);
  const close = () => setOpen(false);

  return (
    <>
      <ActionButton size='md' onClick={() => setOpen(true)}>
        dialog 열기
      </ActionButton>
      <Dialog open={open} onClose={close}>
        <Dialog.Header>
          <Dialog.Title>Title</Dialog.Title>
          <Dialog.Description>description</Dialog.Description>
        </Dialog.Header>
        <Dialog.Body>
          <input placeholder='placeholder' />
        </Dialog.Body>
        <Dialog.Footer>
          <ActionButton
            size='sm'
            variant='outline'
            tone='neutral'
            onClick={close}>
            버튼
          </ActionButton>
          <ActionButton
            size='sm'
            variant='solid'
            tone='interactive'
            onClick={close}>
            버튼
          </ActionButton>
        </Dialog.Footer>
      </Dialog>
    </>
  );
}

export const Default: Story = {
  render: () => <DefaultExample />,
};
