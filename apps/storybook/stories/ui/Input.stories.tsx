import { Input, type InputProps, type InputVariant } from '@mumukji/ui';
import type { Meta, StoryObj } from '@storybook/react-vite';
import { useState } from 'react';
import { userEvent, within } from 'storybook/test';

/** 부모가 value를 관리하는 사용 예시입니다. */
const ControlledInput = ({ value: initialValue, ...props }: InputProps) => {
  const [value, setValue] = useState(initialValue);

  return (
    <Input
      {...props}
      value={value}
      onChange={(event) => setValue(event.target.value)}
      onClear={() => setValue('')}
    />
  );
};

const meta: Meta<typeof Input> = {
  title: 'UI/03. Controls/Input',
  component: Input,
  parameters: {
    layout: 'padded',
    docs: {
      description: {
        component:
          '텍스트 입력 칸 단독 컴포넌트입니다. dropdown variant는 없으며, 드롭다운 선택은 chip이 담당합니다. field에서 재사용됩니다. default/focused/typing/disabled는 CSS(:focus-within, :disabled)로 처리되며, error만 prop으로 직접 제어합니다. 입력값은 내부 state 없이 부모가 value/onChange/onClear로 관리하며, onClear를 전달한 경우에만 clear 버튼이 표출됩니다.',
      },
    },
  },
  render: (args) => <ControlledInput {...args} />,
  args: {
    value: '',
    variant: 'outline',
    placeholder: 'placeholder',
    'aria-label': '입력',
    maxLength: 20,
  },
  argTypes: {
    value: { control: false },
    variant: {
      control: 'inline-radio',
      options: ['outline', 'underline'],
    },
    error: {
      control: 'boolean',
      description: '외부 검증 로직에서 판단한 에러 상태만 prop으로 제어합니다.',
    },
    errorMessage: { control: 'text' },
  },
};

export default meta;

type Story = StoryObj<typeof Input>;

export const Default: Story = {};

export const Underline: Story = {
  args: {
    variant: 'underline',
  },
};

export const Focused: Story = {
  play: async ({ canvasElement }) => {
    await userEvent.click(within(canvasElement).getByRole('textbox'));
  },
};

export const Typing: Story = {
  play: async ({ canvasElement }) => {
    await userEvent.type(
      within(canvasElement).getByRole('textbox'),
      'Input text',
    );
  },
};

export const Completed: Story = {
  args: {
    value: 'Input text',
  },
};

export const Error: Story = {
  args: {
    error: true,
    value: 'Input text',
    errorMessage: 'help message',
  },
};

export const Disabled: Story = {
  args: {
    disabled: true,
    value: 'Input text',
  },
};

export const ReadOnly: Story = {
  args: {
    readOnly: true,
    value: '수정하면 안 되는 값',
  },
};

// ── variant × 상태 매트릭스 ──
const variants: InputVariant[] = ['outline', 'underline'];
const cases: {
  label: string;
  value: string;
  error?: boolean;
  disabled?: boolean;
}[] = [
  { label: 'default', value: '' },
  { label: 'completed', value: 'Input text' },
  { label: 'error', value: 'Input text', error: true },
  { label: 'disabled', value: 'Input text', disabled: true },
];

export const VariantStateMatrix: Story = {
  parameters: { controls: { disable: true } },
  render: (args: InputProps) => (
    <div style={{ display: 'flex', gap: 32 }}>
      {variants.map((variant) => (
        <div
          key={variant}
          style={{
            display: 'flex',
            flexDirection: 'column',
            gap: 16,
            width: 280,
          }}>
          <strong>{variant}</strong>
          {cases.map(({ label, value, error, disabled }) => (
            <div key={label}>
              <ControlledInput
                {...args}
                variant={variant}
                value={value}
                error={error}
                disabled={disabled}
                errorMessage={error ? 'help message' : undefined}
              />
            </div>
          ))}
        </div>
      ))}
    </div>
  ),
};
