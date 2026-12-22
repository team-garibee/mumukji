import { Box, Divider } from '@mumukji/ui';
import type { Meta, StoryObj } from '@storybook/react-vite';

const meta: Meta<typeof Divider> = {
  title: 'UI/08. Layout/Divider',
  component: Divider,
  parameters: {
    layout: 'padded',
  },
};

export default meta;

type Story = StoryObj<typeof Divider>;

export const Default: Story = {
  render: () => (
    <>
      <Box py='md'>오늘의 메뉴</Box>
      <Divider />
      <Box py='md'>추천 식당</Box>
    </>
  ),
};
