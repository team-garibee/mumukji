import { IconArrowRight } from '@mumukji/icons';
import clsx from 'clsx';
import { forwardRef, type MouseEventHandler, type ReactNode } from 'react';
import {
  ButtonBase,
  type ButtonBaseProps,
} from '@/components/buttons/base/ButtonBase';
import styles from '@/components/list/group-brand-button/GroupBrandButton.module.scss';
import { Flex } from '@/components/primitive/flex/Flex';
import { Typography } from '@/components/primitive/typography/Typography';

interface GroupBrandButtonOwnProps {
  title: ReactNode;
  sub: string;
  label: string;
  onClick: MouseEventHandler<HTMLButtonElement>;
}

export type GroupBrandButtonProps = GroupBrandButtonOwnProps &
  Omit<
    ButtonBaseProps,
    'children' | 'disabled' | 'isLoading' | 'loadingText' | 'title' | 'type'
  >;

export const GroupBrandButton = forwardRef<
  HTMLButtonElement,
  GroupBrandButtonProps
>(({ title, sub, label, className, ...props }, ref) => (
  <ButtonBase
    aria-haspopup='dialog'
    {...props}
    ref={ref}
    type='button'
    className={clsx(styles.GroupBrandButton, className)}>
    <Flex as='span' direction='column' gap='2xs' className={styles.Content}>
      <Typography
        variant='label-lg-strong'
        color='fg-brand-contrast'
        className={styles.TruncatedText}>
        {title}
      </Typography>
      <Typography variant='caption-md' className={styles.TruncatedText}>
        {sub}
      </Typography>
    </Flex>
    <Flex as='span' align='center' gap='2xs' className={styles.Trailing}>
      <Typography variant='label-lg' className={styles.TruncatedText}>
        {label}
      </Typography>
      <IconArrowRight size={20} />
    </Flex>
  </ButtonBase>
));

GroupBrandButton.displayName = 'GroupBrandButton';
