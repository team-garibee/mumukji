import {
  IconArrowRight,
  IconEdit,
  IconStarFilled,
  IconStarOutlined,
  IconTrash,
} from '@mumukji/icons';
import clsx from 'clsx';
import { forwardRef, type MouseEventHandler, type Ref } from 'react';
import { ButtonBase } from '@/components/buttons/base/ButtonBase';
import { IconButton } from '@/components/buttons/icon-button/IconButton';
import { ReactionButton } from '@/components/buttons/reaction-button/ReactionButton';
import styles from '@/components/list/group-default/GroupDefault.module.scss';
import { Flex, type FlexProps } from '@/components/primitive/flex/Flex';
import { Typography } from '@/components/primitive/typography/Typography';

const cardLayout = {
  align: 'center',
  gap: 'sm',
  pl: 'lg',
  pr: 'md',
} satisfies FlexProps;

interface GroupDefaultContentProps {
  title: string;
  description: string;
}

const GroupDefaultContent = ({
  title,
  description,
}: GroupDefaultContentProps) => (
  <Flex as='span' gap='2xs' className={styles.Content}>
    <Typography
      variant='label-lg-strong'
      color='fg-neutral-muted'
      className={styles.TruncatedText}>
      {title}
    </Typography>
    <Typography
      variant='caption-md'
      color='fg-neutral-subtle'
      className={styles.TruncatedText}>
      {description}
    </Typography>
  </Flex>
);

export type GroupDefaultProps = GroupDefaultContentProps & {
  className?: string;
} & (
    | {
        mode?: 'view';
        isFavorite?: boolean;
        onClick: MouseEventHandler<HTMLButtonElement>;
      }
    | {
        mode: 'edit';
        isFavorite: boolean;
        onFavoriteChange: (isFavorite: boolean) => void;
        onEdit: MouseEventHandler<HTMLButtonElement>;
        onDelete: MouseEventHandler<HTMLButtonElement>;
      }
  );

/** 저장한 메뉴 그룹으로 룰렛을 시작하거나 그룹을 관리하는 카드입니다. */
export const GroupDefault = forwardRef<
  HTMLButtonElement | HTMLDivElement,
  GroupDefaultProps
>((props, ref) => {
  const { title, description, isFavorite, className } = props;
  if (props.mode === 'edit') {
    return (
      <Flex
        {...cardLayout}
        ref={ref}
        className={clsx(styles.GroupDefault, className)}>
        <ReactionButton
          icon={isFavorite ? <IconStarFilled /> : <IconStarOutlined />}
          aria-label={`${title} 즐겨찾기`}
          isActive={isFavorite}
          onClick={() => props.onFavoriteChange(!isFavorite)}
        />
        <GroupDefaultContent title={title} description={description} />
        <Flex align='center' gap='xs'>
          <IconButton
            size='sm'
            emphasis='muted'
            icon={<IconEdit />}
            aria-label={`${title} 수정`}
            onClick={props.onEdit}
          />
          <IconButton
            size='sm'
            emphasis='muted'
            icon={<IconTrash />}
            aria-label={`${title} 삭제`}
            aria-haspopup='dialog'
            onClick={props.onDelete}
          />
        </Flex>
      </Flex>
    );
  }

  return (
    <ButtonBase
      ref={ref as Ref<HTMLButtonElement>}
      className={clsx(styles.GroupDefault, styles.View, className)}
      aria-label={`${title} 룰렛 시작`}
      onClick={props.onClick}>
      <Flex as='span' {...cardLayout}>
        {isFavorite && (
          <Flex as='span' p='2xs' className={styles.Star}>
            <IconStarFilled />
          </Flex>
        )}
        <GroupDefaultContent title={title} description={description} />
        <IconArrowRight size={16} />
      </Flex>
    </ButtonBase>
  );
});

GroupDefault.displayName = 'GroupDefault';
