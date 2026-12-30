import clsx from 'clsx';
import { forwardRef, type ComponentPropsWithoutRef } from 'react';
import styles from '@/components/navigation/page-indicator/PageIndicator.module.scss';
import { Flex } from '@/components/primitive/flex/Flex';
import { Typography } from '@/components/primitive/typography/Typography';

export interface PageIndicatorProps extends Omit<
  ComponentPropsWithoutRef<'span'>,
  'children'
> {
  currentPage: number;
  totalPages: number;
}

/** 여러 단계 중 현재 위치를 표시합니다. */
export const PageIndicator = forwardRef<HTMLSpanElement, PageIndicatorProps>(
  ({ currentPage, totalPages, className, ...props }, ref) => (
    <Flex
      as='span'
      role='status'
      align='center'
      justify='center'
      gap='3xs'
      px='xs'
      py='3xs'
      {...props}
      ref={ref}
      className={clsx(styles.PageIndicator, className)}>
      <Typography variant='caption-sm' color='fg-highlight'>
        {Math.min(currentPage, totalPages)}
      </Typography>
      <Typography variant='caption-sm'>/</Typography>
      <Typography variant='caption-sm'>{totalPages}</Typography>
    </Flex>
  ),
);

PageIndicator.displayName = 'PageIndicator';
