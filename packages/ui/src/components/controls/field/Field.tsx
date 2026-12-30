'use client';

import clsx from 'clsx';
import { forwardRef, useId, type FormEvent, type ReactNode } from 'react';
import { ActionButton } from '@/components/buttons/action-button/ActionButton';
import { Chip } from '@/components/controls/chip/Chip';
import styles from '@/components/controls/field/Field.module.scss';
import { Input, type InputProps } from '@/components/controls/input/Input';
import { Form } from '@/components/primitive/form/Form';
import { Typography } from '@/components/primitive/typography/Typography';

export type FieldVariant = 'menu-field' | 'text-field';

type FieldInputProps = Omit<InputProps, 'variant'>;

interface MenuFieldProps extends FieldInputProps {
  /** chip + input + 취소/완료 버튼으로 구성된 입력 카드 */
  variant?: 'menu-field';
  /** chip에 표시할 텍스트 (예: 선택한 음식 종류) */
  chipLabel: ReactNode;
  /** chip 클릭 시 호출됩니다. 종류를 고르는 바텀시트를 여는 데 사용합니다. */
  onChipClick?: () => void;
  /** 취소 버튼 클릭 시 호출됩니다. */
  onCancel?: () => void;
  /**
   * 완료 버튼 클릭 또는 입력 칸에서 Enter 입력 시 호출됩니다.
   * `error`인 동안에는 완료할 수 없으므로, 값이 바뀌면 부모가 `error`를 해제해야 합니다.
   */
  onComplete?: () => void;
  /** 입력값 외의 조건(예: 종류 미선택)으로 완료를 막아야 할 때 사용합니다. */
  completeDisabled?: boolean;
}

interface TextFieldProps extends FieldInputProps {
  /** input 단독 */
  variant: 'text-field';
}

export type FieldProps = MenuFieldProps | TextFieldProps;

const MenuField = forwardRef<HTMLInputElement, Omit<MenuFieldProps, 'variant'>>(
  (
    {
      className,
      chipLabel,
      onChipClick,
      onCancel,
      onComplete,
      completeDisabled = false,
      value,
      error = false,
      errorMessage,
      disabled = false,
      'aria-describedby': ariaDescribedBy,
      ...inputProps
    },
    ref,
  ) => {
    const errorMessageId = `${useId()}-error`;
    const showErrorMessage = error && Boolean(errorMessage) && !disabled;
    const canComplete =
      !disabled && !error && !completeDisabled && value.trim().length > 0;

    const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
      event.preventDefault();
      onComplete?.();
    };

    return (
      <Form
        className={clsx(
          styles.Field,
          disabled && styles['Field-disabled'],
          className,
        )}
        onSubmit={handleSubmit}>
        <Chip
          dropdown
          className={styles.FieldChip}
          disabled={disabled}
          onClick={onChipClick}>
          {chipLabel}
        </Chip>

        <Input
          {...inputProps}
          ref={ref}
          variant='underline'
          value={value}
          error={error && !disabled}
          disabled={disabled}
          aria-describedby={
            showErrorMessage
              ? [errorMessageId, ariaDescribedBy].filter(Boolean).join(' ')
              : ariaDescribedBy
          }
        />

        <div className={styles.FieldFooter}>
          {/* 에러 메시지가 버튼과 같은 줄에 놓이므로 Input 대신 Field가 렌더링한다. */}
          {showErrorMessage && (
            <Typography
              as='p'
              variant='caption-md'
              color='fg-negative'
              id={errorMessageId}
              className={styles.FieldErrorMessage}
              role='alert'>
              {errorMessage}
            </Typography>
          )}

          <div className={styles.FieldActions}>
            <ActionButton
              className={styles.FieldCancelButton}
              variant='outline'
              tone='neutral'
              size='xs'
              disabled={disabled}
              onClick={onCancel}>
              취소
            </ActionButton>
            <ActionButton
              type='submit'
              variant='solid'
              tone='interactive'
              size='xs'
              disabled={!canComplete}>
              완료
            </ActionButton>
          </div>
        </div>
      </Form>
    );
  },
);

MenuField.displayName = 'MenuField';

/**
 * `chip`, `input`, `action-button`을 조합한 입력 컴포넌트입니다.
 * `menu-field`는 `<form>`으로 렌더링되므로 다른 form 안에 중첩하지 않습니다.
 * `ref`는 내부 input 요소를 가리킵니다.
 */
export const Field = forwardRef<HTMLInputElement, FieldProps>((props, ref) => {
  if (props.variant === 'text-field') {
    const { variant: _variant, ...inputProps } = props;

    return <Input {...inputProps} ref={ref} />;
  }

  const { variant: _variant, ...menuFieldProps } = props;

  return <MenuField {...menuFieldProps} ref={ref} />;
});

Field.displayName = 'Field';
