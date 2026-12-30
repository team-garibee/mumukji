import { SectionHeader } from '@mumukji/ui';
import type { Meta, StoryObj } from '@storybook/react-vite';

const meta: Meta<typeof SectionHeader> = {
  title: 'UI/05. List/SectionHeader',
  component: SectionHeader,
  parameters: {
    layout: 'padded',
    docs: {
      description: {
        component:
          '목록 위에 표시하는 섹션 제목입니다. currentCount와 totalCount를 함께 전달하면 현재 개수를 파란색으로 강조합니다.',
      },
    },
  },
  args: {
    as: 'h2',
    label: '그룹',
  },
  argTypes: {
    as: {
      control: 'select',
      options: ['h2', 'h3'],
      description: '문서 구조에 맞춰 제목 태그를 선택합니다.',
    },
    label: { control: 'text', description: '섹션 제목입니다.' },
    currentCount: {
      control: { type: 'number', min: 0, step: 1 },
      description: '현재 개수입니다.',
    },
    totalCount: {
      control: { type: 'number', min: 0, step: 1 },
      description: '전체 개수입니다.',
    },
  },
};

export default meta;

type Story = StoryObj<typeof SectionHeader>;

export const Default: Story = {};

export const WithCount: Story = {
  args: {
    as: 'h3',
    currentCount: 7,
    totalCount: 20,
  },
};
