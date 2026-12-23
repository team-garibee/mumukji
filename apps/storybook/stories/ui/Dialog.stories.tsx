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
        component: `- Header, Title, Description, Body, Footer를 조합해 사용하는 컴파운드 컴포넌트입니다.
- 각 칸은 children만 받으며, Dialog 안에서만 사용할 수 있습니다.
- 열림 여부는 open과 onClose로 제어하며, 배경 클릭 또는 ESC 입력 시 onClose가 호출됩니다.
- Title이 없으면 Dialog에 aria-label을 넘겨 스크린 리더가 읽을 이름을 지정해 주세요.`,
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
  parameters: {
    docs: {
      // render가 감싼 함수 이름만 보이지 않도록 Show code에 실제 사용 코드를 지정
      source: {
        code: `const [open, setOpen] = useState(false);
const close = () => setOpen(false);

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
    <ActionButton size='sm' variant='outline' tone='neutral' onClick={close}>
      버튼
    </ActionButton>
    <ActionButton size='sm' variant='solid' tone='interactive' onClick={close}>
      버튼
    </ActionButton>
  </Dialog.Footer>
</Dialog>`,
      },
    },
  },
};

function LongContentExample() {
  const [open, setOpen] = useState(false);
  const close = () => setOpen(false);

  return (
    <>
      <ActionButton size='md' onClick={() => setOpen(true)}>
        긴 본문 dialog 열기
      </ActionButton>
      <Dialog open={open} onClose={close}>
        <Dialog.Header>
          <Dialog.Title>이용 약관</Dialog.Title>
          <Dialog.Description>
            본문이 길면 Body 안에서만 스크롤됩니다.
          </Dialog.Description>
        </Dialog.Header>
        <Dialog.Body>
          {Array.from({ length: 30 }, (_, index) => (
            <p key={index}>약관 내용 {index + 1}</p>
          ))}
        </Dialog.Body>
        <Dialog.Footer>
          <ActionButton
            size='sm'
            variant='solid'
            tone='interactive'
            onClick={close}>
            확인
          </ActionButton>
        </Dialog.Footer>
      </Dialog>
    </>
  );
}

export const LongContent: Story = {
  render: () => <LongContentExample />,
  parameters: {
    docs: {
      description: {
        story:
          '본문이 화면보다 길면 Header와 Footer는 고정되고 Body 안에서만 스크롤됩니다.',
      },
      source: {
        code: `const [open, setOpen] = useState(false);
const close = () => setOpen(false);

<ActionButton size='md' onClick={() => setOpen(true)}>
  긴 본문 dialog 열기
</ActionButton>
<Dialog open={open} onClose={close}>
  <Dialog.Header>
    <Dialog.Title>이용 약관</Dialog.Title>
    <Dialog.Description>본문이 길면 Body 안에서만 스크롤됩니다.</Dialog.Description>
  </Dialog.Header>
  <Dialog.Body>
    {Array.from({ length: 30 }, (_, index) => (
      <p key={index}>약관 내용 {index + 1}</p>
    ))}
  </Dialog.Body>
  <Dialog.Footer>
    <ActionButton size='sm' variant='solid' tone='interactive' onClick={close}>
      확인
    </ActionButton>
  </Dialog.Footer>
</Dialog>`,
      },
    },
  },
};

function WithoutTitleExample() {
  const [open, setOpen] = useState(false);
  const close = () => setOpen(false);

  return (
    <>
      <ActionButton size='md' onClick={() => setOpen(true)}>
        제목 없는 dialog 열기
      </ActionButton>
      <Dialog open={open} onClose={close} aria-label='삭제 확인'>
        <Dialog.Body>
          <p>정말 삭제할까요?</p>
        </Dialog.Body>
        <Dialog.Footer>
          <ActionButton
            size='sm'
            variant='outline'
            tone='neutral'
            onClick={close}>
            취소
          </ActionButton>
          <ActionButton
            size='sm'
            variant='solid'
            tone='interactive'
            onClick={close}>
            삭제
          </ActionButton>
        </Dialog.Footer>
      </Dialog>
    </>
  );
}

export const WithoutTitle: Story = {
  render: () => <WithoutTitleExample />,
  parameters: {
    docs: {
      description: {
        story:
          '화면에 제목을 두지 않을 때는 aria-label로 dialog의 이름을 넘겨 스크린 리더가 읽을 수 있게 합니다.',
      },
      source: {
        code: `const [open, setOpen] = useState(false);
const close = () => setOpen(false);

<ActionButton size='md' onClick={() => setOpen(true)}>
  제목 없는 dialog 열기
</ActionButton>
<Dialog open={open} onClose={close} aria-label='삭제 확인'>
  <Dialog.Body>
    <p>정말 삭제할까요?</p>
  </Dialog.Body>
  <Dialog.Footer>
    <ActionButton size='sm' variant='outline' tone='neutral' onClick={close}>
      취소
    </ActionButton>
    <ActionButton size='sm' variant='solid' tone='interactive' onClick={close}>
      삭제
    </ActionButton>
  </Dialog.Footer>
</Dialog>`,
      },
    },
  },
};
