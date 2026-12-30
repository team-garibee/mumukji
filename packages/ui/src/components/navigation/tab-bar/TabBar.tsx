import clsx from 'clsx';
import {
  forwardRef,
  type ComponentPropsWithRef,
  type ComponentPropsWithoutRef,
  type ElementType,
  type ForwardRefRenderFunction,
  type ReactElement,
  type ReactNode,
} from 'react';
import {
  LinkBase,
  type LinkBaseProps,
} from '@/components/buttons/base/LinkBase';
import styles from '@/components/navigation/tab-bar/TabBar.module.scss';
import { Flex } from '@/components/primitive/flex/Flex';
import { Typography } from '@/components/primitive/typography/Typography';

export type TabBarProps = ComponentPropsWithoutRef<'nav'>;

interface TabBarItemOwnProps {
  /** 라벨 위에 표시하는 아이콘. 색은 currentColor로 라벨과 함께 바뀝니다. */
  icon: ReactNode;
  /** 현재 페이지의 탭이면 true. brand 색과 aria-current="page"가 적용됩니다. */
  selected?: boolean;
  children: ReactNode;
}

export type TabBarItemProps<T extends ElementType = 'a'> = TabBarItemOwnProps &
  Omit<LinkBaseProps<T>, keyof TabBarItemOwnProps>;

type TabBarItemComponent = {
  <T extends ElementType = 'a'>(
    props: TabBarItemProps<T> & {
      ref?: ComponentPropsWithRef<T>['ref'];
    },
  ): ReactElement | null;
  displayName?: string;
};

/**
 * 화면 하단의 탭 네비게이션입니다.
 *
 * 탭을 배치하는 틀만 제공하며, 탭 구성은 사용하는 쪽에서 `TabBar.Item`으로 조합합니다.
 * 자체 상태가 없으므로 현재 페이지의 탭에 `selected`를 넘겨 주세요.
 * 화면에 nav가 여러 개라면 `aria-label`로 이름을 붙여 구분해 주세요.
 */
const TabBarRoot = forwardRef<HTMLElement, TabBarProps>(
  ({ className, children, ...props }, ref) => (
    <Flex
      ref={ref}
      as='nav'
      className={clsx(styles.TabBar, className)}
      {...props}>
      {children}
    </Flex>
  ),
);

TabBarRoot.displayName = 'TabBar';

const TabBarItemRender = <T extends ElementType = 'a'>(
  { icon, selected = false, className, children, ...props }: TabBarItemProps<T>,
  ref: ComponentPropsWithRef<T>['ref'],
) => (
  <LinkBase
    ref={ref}
    aria-current={selected ? 'page' : undefined}
    className={clsx(
      styles.TabBarItem,
      selected && styles.TabBarItemSelected,
      className,
    )}
    {...(props as LinkBaseProps<T>)}>
    <span className={styles.TabBarItemIcon}>{icon}</span>
    <Typography variant='label-sm-strong' className={styles.TabBarItemLabel}>
      {children}
    </Typography>
  </LinkBase>
);

/**
 * TabBar 안의 탭 한 칸입니다. 아이콘과 라벨로 구성됩니다.
 * 페이지 이동용 링크이므로 `as`에 Next Link 등 링크 컴포넌트를 넘길 수 있습니다.
 */
export const TabBarItem = forwardRef(
  TabBarItemRender as unknown as ForwardRefRenderFunction<
    HTMLElement,
    TabBarItemOwnProps
  >,
) as unknown as TabBarItemComponent;

TabBarItem.displayName = 'TabBar.Item';

export const TabBar = Object.assign(TabBarRoot, {
  Item: TabBarItem,
});
