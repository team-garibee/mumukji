import { Field, type FieldProps } from '@mumukji/ui';
import type { Meta, StoryObj } from '@storybook/react-vite';
import { useState } from 'react';
import { expect, fn, userEvent, within } from 'storybook/test';

/** 부모가 value를 관리하는 사용 예시입니다. */
const ControlledField = (props: FieldProps) => {
  const [value, setValue] = useState(props.value);

  return (
    <Field
      {...props}
      value={value}
      onChange={(event) => setValue(event.target.value)}
      onClear={() => setValue('')}
    />
  );
};

const onChipClick = fn();
const onCancel = fn();
const onComplete = fn();

const menuFieldArgs = {
  variant: 'menu-field',
  chipLabel: '카테고리',
  value: '',
  placeholder: '가게 또는 메뉴를 입력해주세요',
  'aria-label': '메뉴 이름',
  maxLength: 20,
  onChipClick,
  onCancel,
  onComplete,
} satisfies FieldProps;

const textFieldArgs = {
  variant: 'text-field',
  value: '',
  placeholder: 'placeholder',
  'aria-label': '입력',
  maxLength: 20,
} satisfies FieldProps;

const meta: Meta<typeof Field> = {
  title: 'UI/03. Controls/Field',
  component: Field,
  parameters: {
    layout: 'padded',
    docs: {
      description: {
        component:
          'chip, input, action-button을 조합한 입력 컴포넌트입니다. menu-field는 chip + input + 취소/완료 버튼으로 구성된 카드이고, text-field는 input 단독입니다. 완료 버튼은 입력값이 있고 error가 아닐 때 활성화되며(값이 바뀌면 부모가 error를 해제), 종류 미선택 같은 추가 조건은 completeDisabled로 막습니다. menu-field는 form으로 렌더링되어 Enter로도 완료할 수 있으므로 다른 form 안에 중첩하지 않습니다.',
      },
    },
  },
  decorators: [
    (Story) => (
      <div style={{ maxWidth: 480, padding: 16, background: '#e5e5e5' }}>
        <Story />
      </div>
    ),
  ],
  render: (args) => <ControlledField {...args} />,
  args: menuFieldArgs,
  argTypes: {
    value: { control: false },
    variant: { control: false },
    error: { control: 'boolean' },
    errorMessage: { control: 'text' },
    disabled: { control: 'boolean' },
  },
  beforeEach: () => {
    onChipClick.mockClear();
    onCancel.mockClear();
    onComplete.mockClear();
  },
};

export default meta;

type Story = StoryObj<typeof Field>;

// ── menu-field ──
export const Default: Story = {
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);

    await expect(canvas.getByRole('button', { name: '완료' })).toBeDisabled();
    await expect(canvas.getByRole('button', { name: '취소' })).toBeEnabled();
  },
};

export const Focused: Story = {
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);

    await userEvent.click(canvas.getByRole('textbox'));
    await userEvent.keyboard('{Enter}');
    await expect(canvas.getByRole('button', { name: '완료' })).toBeDisabled();
    await expect(onComplete).not.toHaveBeenCalled();
  },
};

export const Typing: Story = {
  args: { chipLabel: '일식' },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);

    await userEvent.type(canvas.getByRole('textbox'), '타마키친');
    await expect(canvas.getByRole('button', { name: '완료' })).toBeEnabled();
    await userEvent.keyboard('{Enter}');
    await expect(onComplete).toHaveBeenCalledTimes(1);
  },
};

export const Completed: Story = {
  args: { chipLabel: '패스트푸드', value: '쉐이크쉑 버거' },
};

export const Error: Story = {
  args: {
    chipLabel: '패스트푸드',
    value: '쉐이크쉑 버거',
    error: true,
    errorMessage: '같은 이름의 메뉴가 있습니다. 다시 입력해주세요.',
  },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);

    await expect(canvas.getByRole('textbox')).toHaveAccessibleDescription(
      '같은 이름의 메뉴가 있습니다. 다시 입력해주세요.',
    );
    await expect(canvas.getByRole('button', { name: '완료' })).toBeDisabled();
    await userEvent.click(canvas.getByRole('textbox'));
    await userEvent.keyboard('{Enter}');
    await expect(onComplete).not.toHaveBeenCalled();
  },
};

export const Disabled: Story = {
  args: { value: 'Input text', disabled: true },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);

    await expect(canvas.getByRole('textbox')).toBeDisabled();
    for (const button of canvas.getAllByRole('button')) {
      await expect(button).toBeDisabled();
    }
  },
};

/** 입력값이 있어도 종류를 고르지 않아 완료할 수 없는 상태입니다. */
export const CompleteDisabled: Story = {
  args: { value: '쉐이크쉑 버거', completeDisabled: true },
  play: async ({ canvasElement }) => {
    await expect(
      within(canvasElement).getByRole('button', { name: '완료' }),
    ).toBeDisabled();
  },
};

/** chip → input → clear → 취소 → 완료 순서로 Tab 이동하고 Enter/Space로 실행합니다. */
export const KeyboardNavigation: Story = {
  args: { value: '쉐이크쉑 버거' },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);

    await userEvent.tab();
    await expect(
      canvas.getByRole('button', { name: '카테고리' }),
    ).toHaveFocus();
    await userEvent.keyboard('{Enter}');
    await expect(onChipClick).toHaveBeenCalledTimes(1);

    await userEvent.tab();
    await expect(canvas.getByRole('textbox')).toHaveFocus();
    await userEvent.tab();
    await expect(
      canvas.getByRole('button', { name: '입력값 지우기' }),
    ).toHaveFocus();

    await userEvent.tab();
    await expect(canvas.getByRole('button', { name: '취소' })).toHaveFocus();
    await userEvent.keyboard(' ');
    await expect(onCancel).toHaveBeenCalledTimes(1);

    await userEvent.tab();
    await expect(canvas.getByRole('button', { name: '완료' })).toHaveFocus();
    await userEvent.keyboard(' ');
    await expect(onComplete).toHaveBeenCalledTimes(1);
  },
};

// ── text-field ──
export const TextField: Story = {
  args: textFieldArgs,
  render: () => <ControlledField {...textFieldArgs} />,
};

// ── variant × 상태 매트릭스 ──
const cases = [
  { label: 'default', value: '' },
  { label: 'completed', value: 'Input text' },
  {
    label: 'error',
    value: 'Input text',
    error: true,
    errorMessage: 'help message',
  },
  { label: 'disabled', value: 'Input text', disabled: true },
];

export const VariantStateMatrix: Story = {
  parameters: { controls: { disable: true } },
  render: () => (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 32 }}>
      {[menuFieldArgs, textFieldArgs].map((variantArgs) => (
        <div
          key={variantArgs.variant}
          style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
          <strong>{variantArgs.variant}</strong>
          {cases.map(({ label, ...state }) => (
            <ControlledField key={label} {...variantArgs} {...state} />
          ))}
        </div>
      ))}
    </div>
  ),
};
