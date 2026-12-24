import clsx from 'clsx';
import { forwardRef, type ReactNode } from 'react';
import {
  ButtonBase,
  type ButtonBaseProps,
} from '@/components/buttons/base/ButtonBase';
import styles from '@/components/buttons/category-button/CategoryButton.module.scss';
import { Box } from '@/components/primitive/box/Box';
import { Typography } from '@/components/primitive/typography/Typography';

interface CategoryButtonOwnProps {
  icon: ReactNode;
  label: ReactNode;
  description?: ReactNode;
  isActive?: boolean;
}

export type CategoryButtonProps = CategoryButtonOwnProps & ButtonBaseProps;

/**
 * 카테고리를 다중 선택할 수 있는 토글형 버튼입니다.
 */
export const CategoryButton = forwardRef<
  HTMLButtonElement,
  CategoryButtonProps
>(
  (
    {
      className,
      icon,
      label,
      description,
      isActive = false,
      onClick,
      ...props
    },
    ref,
  ) => (
    <ButtonBase
      ref={ref}
      aria-pressed={isActive}
      className={clsx(
        styles.CategoryButton,
        isActive && styles.CategoryButtonActive,
        className,
      )}
      onClick={onClick}
      {...props}>
      <Box as='span' className={styles.CategoryButtonIcon} aria-hidden='true'>
        {icon}
      </Box>
      <Typography
        variant='label-lg-strong'
        className={styles.CategoryButtonLabel}>
        {label}
      </Typography>
      {description && (
        <Typography
          variant='caption-md'
          className={styles.CategoryButtonDescription}>
          {description}
        </Typography>
      )}
    </ButtonBase>
  ),
);

CategoryButton.displayName = 'CategoryButton';
