'use client';

import { IconCloseCircleFilled } from '@mumukji/icons';
import clsx from 'clsx';
import {
  forwardRef,
  useId,
  useImperativeHandle,
  useRef,
  type ComponentPropsWithoutRef,
  type ReactNode,
} from 'react';
import { IconButton } from '../../buttons/icon-button/IconButton';
import { Typography } from '../../primitive/typography/Typography';
import styles from './Input.module.scss';

export type InputVariant = 'outline' | 'underline';

export interface InputProps extends Omit<
  ComponentPropsWithoutRef<'input'>,
  'value' | 'defaultValue'
> {
  /** 입력값. 내부 state 없이 부모가 `onChange`/`onClear`로 관리합니다. */
  value: string;
  /** outline / underline. 네이티브 style(CSS) 속성과 겹치지 않도록 variant로 명명합니다. */
  variant?: InputVariant;
  /**
   * default / focused / typing / disabled는 CSS(:focus-within, :disabled)로
   * 처리되는 시각적 상태라 컴포넌트가 별도로 관리하지 않습니다.
   * error만 외부 검증 로직에서만 판단 가능하므로 prop으로 직접 지정합니다.
   */
  error?: boolean;
  errorMessage?: ReactNode;
  /** 최대 글자 수. 전달한 경우에만 입력을 제한하고 글자 수 카운터를 표출합니다. */
  maxLength?: number;
  /** X(clear) 버튼 aria-label. 기본값: '입력값 지우기' */
  clearButtonLabel?: string;
  /** X(clear) 버튼 클릭 시 호출됩니다. 전달한 경우에만 버튼이 표출되며, 값 초기화는 부모가 처리합니다. */
  onClear?: () => void;
}

/**
 * 텍스트 입력 칸 단독 컴포넌트입니다. dropdown variant는 없으며,
 * 드롭다운 선택은 `chip`이 담당합니다. `field`에서 재사용됩니다.
 */
export const Input = forwardRef<HTMLInputElement, InputProps>(
  (
    {
      className,
      variant = 'outline',
      error = false,
      value,
      maxLength,
      disabled = false,
      readOnly = false,
      errorMessage,
      clearButtonLabel = '입력값 지우기',
      onClear,
      id,
      'aria-describedby': ariaDescribedBy,
      ...rest
    },
    ref,
  ) => {
    const generatedId = useId();
    const inputId = id ?? generatedId;
    const errorMessageId = `${inputId}-error`;

    const innerRef = useRef<HTMLInputElement>(null);
    useImperativeHandle<HTMLInputElement | null, HTMLInputElement | null>(
      ref,
      () => innerRef.current,
      [],
    );

    const currentLength = value.length;
    // 지울 수 없는 상태이거나 onClear가 없으면 clear 버튼을 표출하지 않는다.
    const showClearButton =
      Boolean(onClear) && currentLength > 0 && !disabled && !readOnly;

    // 값 초기화는 onClear를 받은 부모가 처리한다.
    const handleClear = () => {
      innerRef.current?.focus();
      onClear?.();
    };

    return (
      <div className={clsx(styles.InputRoot, className)}>
        <div
          className={clsx(
            styles.Input,
            styles[`Input-${variant}`],
            error && styles['Input-error'],
          )}
          data-variant={variant}>
          <input
            ref={innerRef}
            id={inputId}
            className={clsx(styles.InputField, 'typo-label-md')}
            value={value}
            maxLength={maxLength}
            disabled={disabled}
            readOnly={readOnly}
            aria-invalid={error || undefined}
            aria-describedby={
              error && errorMessage
                ? [errorMessageId, ariaDescribedBy].filter(Boolean).join(' ')
                : ariaDescribedBy
            }
            {...rest}
          />

          {showClearButton && (
            <IconButton
              type='button'
              className={styles.InputClearButton}
              icon={<IconCloseCircleFilled />}
              aria-label={clearButtonLabel}
              size='sm'
              tone='neutral'
              emphasis='subtle'
              onClick={handleClear}
            />
          )}

          {maxLength !== undefined && (
            <Typography
              as='span'
              variant='label-sm'
              color={disabled ? 'fg-disabled' : 'fg-placeholder'}
              className={styles.InputCounter}>
              {currentLength}/{maxLength}
            </Typography>
          )}
        </div>

        {error && errorMessage && (
          <Typography
            as='p'
            variant='caption-md'
            color='fg-negative'
            id={errorMessageId}
            className={styles.InputErrorMessage}
            role='alert'>
            {errorMessage}
          </Typography>
        )}
      </div>
    );
  },
);

Input.displayName = 'Input';
