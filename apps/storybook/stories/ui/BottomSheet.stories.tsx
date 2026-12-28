import {
  ActionButton,
  BottomSheet,
  Box,
  Dimmed,
  Typography,
} from '@mumukji/ui';
import type { Meta, StoryObj } from '@storybook/react-vite';
import { useState } from 'react';

const meta = {
  title: 'UI/04. Overlay/BottomSheet',
  component: BottomSheet,
  parameters: { layout: 'fullscreen' },
  argTypes: {
    showHandle: {
      control: 'boolean',
      description: '상단 드래그 핸들을 표시합니다.',
    },
    footer: {
      control: 'boolean',
      description: '하단에 확인 버튼을 표시합니다.',
    },
    children: {
      control: false,
      description:
        '헤더와 푸터 사이에 표시되는 본문입니다. 길면 본문만 스크롤됩니다.',
    },
  },
  args: {
    title: '카테고리',
    showHandle: true,
    footer: true,
    onClose: () => {},
  },
  render: function BottomSheetExample({ footer, ...args }, { viewMode }) {
    const [isOpen, setIsOpen] = useState(false);
    const isDocs = viewMode === 'docs';
    const close = () => {
      setIsOpen(false);
      args.onClose();
    };

    return (
      <Box
        p='xl'
        style={
          isDocs
            ? { height: 720, containerType: 'size', transform: 'translateZ(0)' }
            : undefined
        }>
        <ActionButton onClick={() => setIsOpen(true)}>
          바텀 시트 열기
        </ActionButton>
        {isOpen && (
          <>
            <Dimmed onClick={close} />
            <BottomSheet
              {...args}
              onClose={close}
              style={isDocs ? { maxBlockSize: '90cqh' } : undefined}
              footer={
                footer === true ? (
                  <ActionButton size='md' onClick={close}>
                    확인
                  </ActionButton>
                ) : (
                  footer
                )
              }
            />
          </>
        )}
      </Box>
    );
  },
} satisfies Meta<typeof BottomSheet>;

export default meta;

type Story = StoryObj<typeof meta>;

const categories = ['한식', '중식', '일식'];

export const Default: Story = {
  args: {
    children: categories.map((category) => (
      <Box key={category} py='md'>
        <Typography>{category}</Typography>
      </Box>
    )),
  },
};

export const WithoutHandle: Story = {
  args: { ...Default.args, showHandle: false },
};

export const WithoutFooter: Story = {
  args: { ...Default.args, footer: false },
};

export const ScrollableContent: Story = {
  parameters: {
    docs: {
      description: {
        story:
          '내용이 넘치면 `children` 영역만 스크롤되고, 헤더와 푸터는 제자리에 유지됩니다.',
      },
    },
  },
  args: {
    title: '스크롤되는 본문',
    children: (
      <Box px='xs'>
        <Box
          style={{
            height: 'max(960px, 120dvh)',
            backgroundColor: 'var(--color-bg-brand-solid)',
          }}
        />
      </Box>
    ),
  },
};
