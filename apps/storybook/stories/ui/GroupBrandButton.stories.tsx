import { GroupBrandButton, Typography } from '@mumukji/ui';
import type { Meta, StoryObj } from '@storybook/react-vite';
import { fn } from 'storybook/test';

const meta: Meta<typeof GroupBrandButton> = {
  title: 'UI/05. List/GroupBrandButton',
  component: GroupBrandButton,
  parameters: {
    layout: 'padded',
    docs: {
      description: {
        component:
          '홈에서 먹지 추천 모달을 여는 버튼입니다. 버튼을 누르고 있는 동안 눌림 상태를 확인할 수 있습니다.',
      },
    },
  },
  args: {
    title: 'title',
    sub: 'sub',
    label: 'label',
    onClick: fn(),
  },
  argTypes: {
    title: {
      control: 'text',
      description:
        '버튼 왼쪽 상단의 제목입니다. JSX로 일부 문구를 강조할 수 있습니다.',
    },
    sub: {
      control: 'text',
      description: '제목 아래에 표시하는 보조 설명입니다.',
    },
    label: {
      control: 'text',
      description: '오른쪽 화살표 앞에 표시하는 행동 안내 문구입니다.',
    },
    onClick: {
      control: false,
      description: '먹지 추천 모달을 여는 함수를 전달한다.',
    },
  },
  decorators: [
    (Story) => (
      <div style={{ display: 'flex', justifyContent: 'center' }}>
        <Story />
      </div>
    ),
  ],
};

export default meta;

type Story = StoryObj<typeof GroupBrandButton>;

export const Default: Story = {};

export const HighlightedTitle: Story = {
  argTypes: {
    title: { control: false },
  },
  args: {
    title: (
      <>
        머먹을지{' '}
        <Typography variant='label-lg-strong' color='fg-neutral'>
          안 정했어?
        </Typography>
      </>
    ),
    sub: '랜덤으로 추천해줄게',
    label: '먹지추천받기',
  },
};
