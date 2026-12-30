import { IconFoodKorean, IconRice, IconTrash } from '@mumukji/icons';
import { BasicItem, IconButton, List, Typography } from '@mumukji/ui';
import type { Meta, StoryObj } from '@storybook/react-vite';
import { expect, fn } from 'storybook/test';

const meta: Meta<typeof BasicItem> = {
  title: 'UI/05. List/BasicItem',
  component: BasicItem,
  parameters: {
    layout: 'padded',
    docs: {
      description: {
        component: '메뉴나 통계를 한 줄씩 보여줍니다.',
      },
    },
  },
  args: {
    avatar: <IconFoodKorean />,
    title: '김치찌개',
  },
  render: (args) => (
    <List>
      <BasicItem {...args} />
    </List>
  ),
  argTypes: {
    avatar: {
      control: false,
      description: '왼쪽 아이콘(32px)',
      table: { type: { summary: 'ReactElement' } },
    },
    title: { control: 'text', description: '메뉴 이름 또는 통계 문장' },
    overline: {
      control: 'text',
      description: '제목 위의 음식 종류 또는 통계 이름',
    },
    overlineColor: {
      control: 'radio',
      options: ['highlight', 'neutral'],
      description: '윗줄 색상',
    },
    description: {
      control: 'text',
      description: '제목 아래에 표시할 콘텐츠',
      table: { type: { summary: 'ReactNode' } },
    },
    right: {
      control: false,
      description: '오른쪽에 표시할 콘텐츠',
      table: {
        type: { summary: 'ReactNode' },
        defaultValue: { summary: 'null' },
      },
    },
  },
};

export default meta;

type Story = StoryObj<typeof BasicItem>;

const onDelete = fn();

const renderDeleteButton = (title: string) => (
  <IconButton
    icon={<IconTrash />}
    size='sm'
    emphasis='subtle'
    aria-label={`${title} 삭제`}
    onClick={onDelete}
  />
);

export const Default: Story = {
  args: {
    overline: '한식',
    overlineColor: 'highlight',
  },
  render: (args) => (
    <List>
      <BasicItem {...args} right={renderDeleteButton(args.title)} />
    </List>
  ),
  play: async ({ canvas, userEvent, args }) => {
    onDelete.mockClear();
    await userEvent.click(canvas.getByText(args.title));
    await expect(onDelete).not.toHaveBeenCalled();
    await userEvent.click(
      canvas.getByRole('button', { name: `${args.title} 삭제` }),
    );
    await expect(onDelete).toHaveBeenCalledTimes(1);
  },
};

export const WithCount: Story = {
  args: {
    title: '한식',
    description: '김치찌개, 닭갈비',
    right: (
      <Typography variant='label-lg' color='fg-neutral-muted'>
        42회
      </Typography>
    ),
  },
};

export const WithNeutralOverline: Story = {
  args: {
    right: null,
    avatar: <IconRice />,
    overline: '평균 선택 시간',
    overlineColor: 'neutral',
    title: '평균 3분 정도 메뉴를 고민해요',
  },
};

export const MenuList: Story = {
  args: { ...Default.args },
  render: (args) => (
    <List>
      {[args.title, '닭갈비'].map((title) => (
        <BasicItem
          key={title}
          {...args}
          title={title}
          right={renderDeleteButton(title)}
        />
      ))}
    </List>
  ),
};
