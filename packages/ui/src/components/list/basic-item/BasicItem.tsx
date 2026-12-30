import clsx from 'clsx';
import {
  cloneElement,
  forwardRef,
  type ReactElement,
  type ReactNode,
} from 'react';
import styles from '@/components/list/basic-item/BasicItem.module.scss';
import { Flex } from '@/components/primitive/flex/Flex';
import { ListItem, type ListItemProps } from '@/components/primitive/list/List';
import { Typography } from '@/components/primitive/typography/Typography';
import type { SpacingProps } from '@/types';

type BasicItemTextProps =
  | {
      overline: string;
      overlineColor?: 'highlight' | 'neutral';
    }
  | { overline?: never; overlineColor?: never };

export type BasicItemProps = Omit<
  ListItemProps,
  'children' | 'onClick' | 'title' | keyof SpacingProps
> &
  BasicItemTextProps & {
    title: string;
    description?: ReactNode;
    avatar?: ReactElement<{ size?: number }>;
    right?: ReactNode;
  };

export const BasicItem = forwardRef<HTMLLIElement, BasicItemProps>(
  (
    {
      title,
      avatar,
      overline,
      overlineColor = 'neutral',
      description,
      right = null,
      className,
      ...props
    },
    ref,
  ) => (
    <ListItem
      {...props}
      ref={ref}
      className={clsx(styles.BasicItem, className)}>
      <Flex align='center' gap='md' p='md'>
        {avatar && (
          <Flex aria-hidden='true' className={styles.Avatar}>
            {cloneElement(avatar, { size: 32 })}
          </Flex>
        )}
        <Flex gap='2xs' className={styles.Content}>
          {overline && (
            <Typography
              variant='label-md'
              color={
                overlineColor === 'highlight'
                  ? 'fg-highlight'
                  : 'fg-neutral-subtle'
              }>
              {overline}
            </Typography>
          )}
          <Typography variant='body-md' color='fg-neutral'>
            {title}
          </Typography>
          {typeof description === 'string' ||
          typeof description === 'number' ? (
            <Typography variant='caption-md' color='fg-neutral-subtle'>
              {description}
            </Typography>
          ) : (
            description
          )}
        </Flex>
        {right}
      </Flex>
    </ListItem>
  ),
);

BasicItem.displayName = 'BasicItem';
