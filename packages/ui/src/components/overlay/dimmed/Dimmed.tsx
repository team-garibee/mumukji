import clsx from 'clsx';
import { forwardRef, type ComponentPropsWithoutRef } from 'react';
import styles from './Dimmed.module.scss';
import { Box } from '@/components/primitive/box/Box';

export type DimmedProps = Omit<
  ComponentPropsWithoutRef<'div'>,
  'children' | 'dangerouslySetInnerHTML' | 'aria-hidden' | 'tabIndex'
>;

/** 모달과 바텀시트에 사용하는 반투명 검정 배경 */
export const Dimmed = forwardRef<HTMLDivElement, DimmedProps>(
  ({ className, ...props }, ref) => (
    <Box
      {...props}
      as='div'
      ref={ref}
      className={clsx(styles.Dimmed, className)}
      aria-hidden='true'
    />
  ),
);

Dimmed.displayName = 'Dimmed';
