import clsx from 'clsx';
import { forwardRef, type ComponentPropsWithoutRef } from 'react';
import styles from '@/components/list/section-header/SectionHeader.module.scss';
import { Typography } from '@/components/primitive/typography/Typography';

type SectionHeaderAs = 'h2' | 'h3';

type SectionHeaderCountProps =
  | { currentCount: number; totalCount: number }
  | { currentCount?: never; totalCount?: never };

export type SectionHeaderProps = Omit<
  ComponentPropsWithoutRef<SectionHeaderAs>,
  'children' | 'style'
> &
  SectionHeaderCountProps & {
    as?: SectionHeaderAs;
    label: string;
  };

export const SectionHeader = forwardRef<HTMLHeadingElement, SectionHeaderProps>(
  (
    { as = 'h2', label, currentCount, totalCount, className, ...props },
    ref,
  ) => (
    <Typography
      {...props}
      ref={ref}
      as={as}
      variant='heading-xs'
      color='fg-neutral'
      className={clsx(styles.SectionHeader, className)}>
      {label}
      {currentCount !== undefined && totalCount !== undefined && (
        <Typography variant='label-lg' color='fg-neutral-subtle'>
          <Typography variant='label-lg' color='fg-interactive'>
            {Math.min(currentCount, totalCount)}
          </Typography>
          /{totalCount}
        </Typography>
      )}
    </Typography>
  ),
);

SectionHeader.displayName = 'SectionHeader';
