import { GroupDefault, type GroupDefaultProps } from '@mumukji/ui';
import type { Meta, StoryObj } from '@storybook/react-vite';
import { useState } from 'react';
import { expect, fn, within } from 'storybook/test';

const meta = {
  title: 'UI/05. List/GroupDefault',
  component: GroupDefault,
  parameters: {
    layout: 'padded',
    docs: {
      description: {
        component:
          '저장한 메뉴 그룹 카드입니다. 보기 모드에서는 카드 전체를 눌러 룰렛을 시작합니다. 편집 모드에서는 즐겨찾기, 수정, 삭제 버튼만 동작합니다. 삭제할 때는 onDelete에서 확인 다이얼로그를 열어 주세요.',
      },
    },
  },
  args: {
    title: '서울 사무실 점심',
    description: '홍콩반점, 김밥천국, 왕족발보쌈, 신전떡볶이',
  },
  decorators: [
    (Story) => (
      <div style={{ maxWidth: 448, marginInline: 'auto' }}>
        <Story />
      </div>
    ),
  ],
} satisfies Meta<typeof GroupDefault>;

export default meta;

type ViewStory = StoryObj<Extract<GroupDefaultProps, { mode?: 'view' }>>;
type EditStory = StoryObj<Extract<GroupDefaultProps, { mode: 'edit' }>>;

export const Default: ViewStory = {
  args: { ...meta.args, mode: 'view', onClick: fn() },
  play: async ({ canvasElement, userEvent, args }) => {
    const canvas = within(canvasElement);
    await userEvent.click(
      canvas.getByRole('button', { name: '서울 사무실 점심 룰렛 시작' }),
    );
    await expect(args.onClick).toHaveBeenCalledOnce();
  },
};

export const Favorite: ViewStory = {
  args: { ...meta.args, mode: 'view', isFavorite: true, onClick: fn() },
};

const editArgs = {
  ...meta.args,
  mode: 'edit',
  isFavorite: false,
  onFavoriteChange: fn(),
  onEdit: fn(),
  onDelete: fn(),
} satisfies GroupDefaultProps;

export const Edit: EditStory = {
  args: editArgs,
  render: function EditCard(args) {
    const [isFavorite, setIsFavorite] = useState(args.isFavorite);

    return (
      <GroupDefault
        {...args}
        isFavorite={isFavorite}
        onFavoriteChange={(next: boolean) => {
          setIsFavorite(next);
          args.onFavoriteChange(next);
        }}
      />
    );
  },
  play: async ({ canvasElement, userEvent, args }) => {
    const canvas = within(canvasElement);
    const favorite = canvas.getByRole('button', {
      name: '서울 사무실 점심 즐겨찾기',
    });
    await expect(canvas.getAllByRole('button')).toHaveLength(3);
    await userEvent.click(favorite);
    await expect(favorite).toHaveAttribute('aria-pressed', 'true');
    await expect(args.onFavoriteChange).toHaveBeenCalledWith(true);
    await userEvent.click(favorite);
    await expect(favorite).toHaveAttribute('aria-pressed', 'false');
    await userEvent.click(
      canvas.getByRole('button', { name: '서울 사무실 점심 수정' }),
    );
    await expect(args.onEdit).toHaveBeenCalledOnce();
    await userEvent.click(
      canvas.getByRole('button', { name: '서울 사무실 점심 삭제' }),
    );
    await expect(args.onDelete).toHaveBeenCalledOnce();
  },
};

export const LongText: EditStory = {
  args: {
    ...editArgs,
    isFavorite: true,
    title: '서울 사무실 근처에서 함께 먹는 점심 메뉴',
    description:
      '홍콩반점, 김밥천국, 왕족발보쌈, 신전떡볶이, 돈가스, 비빔밥, 순두부찌개',
  },
};
