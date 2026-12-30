import { PageIndicator } from '@mumukji/ui';
import type { Meta, StoryObj } from '@storybook/react-vite';
import { expect } from 'storybook/test';

const meta = {
  title: 'UI/06. Navigation/PageIndicator',
  component: PageIndicator,
  args: {
    currentPage: 1,
    totalPages: 3,
  },
} satisfies Meta<typeof PageIndicator>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const CurrentPageExceedsTotal: Story = {
  args: {
    currentPage: 5,
    totalPages: 3,
  },
  play: async ({ canvas }) => {
    await expect(canvas.getByRole('status')).toHaveTextContent('3/3');
  },
};
