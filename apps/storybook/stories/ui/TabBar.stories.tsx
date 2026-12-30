import { IconEdit, IconHome, IconRice } from '@mumukji/icons';
import { TabBar } from '@mumukji/ui';
import type { Meta, StoryObj } from '@storybook/react-vite';
import { useState, type MouseEvent } from 'react';

const TABS = [
  { href: '#history', label: '머먹었더라?', icon: <IconRice /> },
  { href: '#home', label: '홈', icon: <IconHome /> },
  { href: '#groups', label: '그룹 목록', icon: <IconEdit /> },
] as const;

const meta: Meta<typeof TabBar> = {
  title: 'UI/06. Navigation/TabBar',
  component: TabBar,
  parameters: {
    layout: 'padded',
    docs: {
      description: {
        component:
          '화면 하단의 탭 네비게이션입니다. 탭을 배치하는 틀만 제공하며, 탭은 `TabBar.Item`으로 조합합니다. 자체 상태가 없으므로 현재 페이지의 탭에 `selected`를 넘겨 주세요.',
      },
    },
  },
  decorators: [
    (Story) => (
      <div style={{ maxWidth: 375, margin: '0 auto' }}>
        <Story />
      </div>
    ),
  ],
};

export default meta;

type Story = StoryObj<typeof TabBar>;

// Storybook iframe은 <base target="_parent">라서 링크를 누르면 Storybook 화면 전체가 이동함. 스토리에서는 이동을 막음
const preventNavigation = (event: MouseEvent<HTMLAnchorElement>) => {
  event.preventDefault();
};

const TabBarExample = () => {
  const [current, setCurrent] = useState<string>(TABS[1].href);

  return (
    <TabBar aria-label='주요 메뉴'>
      {TABS.map(({ href, label, icon }) => (
        <TabBar.Item
          key={href}
          href={href}
          icon={icon}
          selected={current === href}
          onClick={(event) => {
            preventNavigation(event);
            setCurrent(href);
          }}>
          {label}
        </TabBar.Item>
      ))}
    </TabBar>
  );
};

export const Default: Story = {
  render: () => <TabBarExample />,
  parameters: {
    docs: {
      // 스토리용 상태·이동 막기 코드 대신, 앱(Next.js)에서 실제로 쓰는 모습을 Show code에 지정
      source: {
        code: `import Link from 'next/link';
import { usePathname } from 'next/navigation';

const pathname = usePathname();

<TabBar aria-label='주요 메뉴'>
  <TabBar.Item
    as={Link}
    href='/history'
    icon={<IconRice />}
    selected={pathname === '/history'}>
    머먹었더라?
  </TabBar.Item>
  <TabBar.Item as={Link} href='/' icon={<IconHome />} selected={pathname === '/'}>
    홈
  </TabBar.Item>
  <TabBar.Item
    as={Link}
    href='/groups'
    icon={<IconEdit />}
    selected={pathname === '/groups'}>
    그룹 목록
  </TabBar.Item>
</TabBar>`,
      },
    },
  },
};

export const ItemStates: Story = {
  name: 'TabBar.Item 상태',
  parameters: {
    docs: {
      description: {
        story:
          '선택되지 않은 탭과 선택된 탭입니다. 선택된 탭은 아이콘과 라벨이 brand 색으로 바뀌고 `aria-current="page"`가 붙습니다.',
      },
      source: {
        code: `<TabBar.Item href='/' icon={<IconHome />}>
  메뉴
</TabBar.Item>
<TabBar.Item href='/' icon={<IconHome />} selected>
  메뉴
</TabBar.Item>`,
      },
    },
  },
  render: () => (
    <TabBar aria-label='상태 예시'>
      <TabBar.Item href='#' icon={<IconHome />} onClick={preventNavigation}>
        메뉴
      </TabBar.Item>
      <TabBar.Item
        href='#'
        icon={<IconHome />}
        selected
        onClick={preventNavigation}>
        메뉴
      </TabBar.Item>
    </TabBar>
  ),
};
