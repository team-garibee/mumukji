import {
  ActionButton,
  BottomSheet,
  Box,
  DropdownItem,
  List,
} from '@mumukji/ui';
import type { Meta, StoryObj } from '@storybook/react-vite';
import { useState } from 'react';

const meta = {
  title: 'UI/04. Overlay/BottomSheet',
  component: BottomSheet,
  parameters: { layout: 'fullscreen' },
  argTypes: {
    open: { control: false },
    closeOnDimmedClick: {
      control: 'boolean',
      description: '배경을 클릭하면 바텀 시트를 닫습니다.',
    },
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
    closeOnDimmedClick: true,
    footer: true,
    onClose: () => {},
  },
  render: function BottomSheetExample({ footer, ...args }) {
    const [isOpen, setIsOpen] = useState(false);
    const close = () => {
      setIsOpen(false);
      args.onClose();
    };

    return (
      <Box p='xl'>
        <ActionButton onClick={() => setIsOpen(true)}>
          바텀 시트 열기
        </ActionButton>
        <BottomSheet
          {...args}
          open={isOpen}
          onClose={close}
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
      </Box>
    );
  },
} satisfies Meta<typeof BottomSheet>;

export default meta;

type Story = StoryObj<typeof meta>;

const categories = ['한식', '중식', '일식'];

function CategoryList() {
  const [selected, setSelected] = useState<string>();

  return (
    <List aria-label='카테고리'>
      {categories.map((category) => (
        <DropdownItem
          key={category}
          selected={selected === category}
          onClick={() => setSelected(category)}>
          {category}
        </DropdownItem>
      ))}
    </List>
  );
}

export const Default: Story = {
  args: {
    children: <CategoryList />,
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
