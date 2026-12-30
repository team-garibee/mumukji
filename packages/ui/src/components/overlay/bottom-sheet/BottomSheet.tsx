'use client';

import { IconClose } from '@mumukji/icons';
import clsx from 'clsx';
import {
  forwardRef,
  useId,
  useRef,
  useState,
  type ComponentPropsWithoutRef,
  type PointerEvent,
  type ReactNode,
} from 'react';
import { IconButton } from '../../buttons/icon-button/IconButton';
import { Box } from '../../primitive/box/Box';
import { Flex } from '../../primitive/flex/Flex';
import { Typography } from '../../primitive/typography/Typography';
import { Dimmed } from '../dimmed/Dimmed';
import { useModalOverlay } from '../hooks/useModalOverlay';
import styles from './BottomSheet.module.scss';

export type BottomSheetProps = Omit<
  ComponentPropsWithoutRef<'div'>,
  'title' | 'onClose' | 'dangerouslySetInnerHTML'
> & {
  /** 조건부 렌더링으로 사용하는 경우 생략 가능 */
  open?: boolean;
  /** 배경 클릭으로 닫을지 여부 */
  closeOnDimmedClick?: boolean;
  title: string;
  onClose: () => void;
  /** 상단 핸들의 표시 여부 */
  showHandle?: boolean;
  /** 본문 아래에 표시할 액션 영역 */
  footer?: ReactNode;
};

const EXPANDED_HEIGHT = '90dvh';
const DRAG_THRESHOLD = 4;
const DISMISS_DISTANCE = 48;

interface HandleDrag {
  pointerId: number;
  startY: number;
  startHeight: number;
  minHeight: number;
  previousHeight: number | string | undefined;
}

/** 화면 하단에 표시되는 바텀 시트 패널입니다. */
export const BottomSheet = forwardRef<HTMLDivElement, BottomSheetProps>(
  ({ open = true, onClose, closeOnDimmedClick = true, ...props }, ref) => {
    const titleId = useId();
    const modal = useModalOverlay({ open, onClose });

    return (
      <dialog
        {...modal}
        className={styles.BottomSheetDialog}
        aria-modal='true'
        aria-labelledby={titleId}>
        <Dimmed onClick={closeOnDimmedClick ? onClose : undefined} />
        {open && (
          <BottomSheetPanel
            {...props}
            ref={ref}
            titleId={titleId}
            onClose={onClose}
          />
        )}
      </dialog>
    );
  },
);

BottomSheet.displayName = 'BottomSheet';

type BottomSheetPanelProps = Omit<
  BottomSheetProps,
  'open' | 'closeOnDimmedClick'
> & {
  titleId: string;
};

const BottomSheetPanel = forwardRef<HTMLDivElement, BottomSheetPanelProps>(
  (
    {
      titleId,
      title,
      onClose,
      showHandle = true,
      footer,
      children,
      className,
      style,
      ...props
    },
    ref,
  ) => {
    const bodyRef = useRef<HTMLElement>(null);
    const dragRef = useRef<HandleDrag | null>(null);
    const didDrag = useRef(false);
    const [height, setHeight] = useState<number | string>();
    const hasFooter =
      footer !== undefined && footer !== null && typeof footer !== 'boolean';

    const startDrag = (event: PointerEvent<HTMLButtonElement>) => {
      const sheet = event.currentTarget.parentElement;
      const body = bodyRef.current;
      const content = body?.parentElement;
      if (
        !event.isPrimary ||
        event.button !== 0 ||
        !sheet ||
        !body ||
        !content
      ) {
        return;
      }

      const startHeight = sheet.getBoundingClientRect().height;
      const contentHeight = content.getBoundingClientRect().height;
      const minContentHeight = Number.parseFloat(
        getComputedStyle(body).minBlockSize,
      );
      dragRef.current = {
        pointerId: event.pointerId,
        startY: event.clientY,
        startHeight,
        minHeight: startHeight - contentHeight + minContentHeight,
        previousHeight: height,
      };
      didDrag.current = false;
      event.currentTarget.setPointerCapture(event.pointerId);
    };

    const updateDrag = (event: PointerEvent<HTMLButtonElement>) => {
      const drag = dragRef.current;
      if (!drag || drag.pointerId !== event.pointerId) {
        return;
      }

      const delta = drag.startY - event.clientY;
      if (Math.abs(delta) < DRAG_THRESHOLD && !didDrag.current) {
        return;
      }

      didDrag.current = true;
      setHeight(Math.max(drag.minHeight, drag.startHeight + delta));
    };

    const endDrag = (event: PointerEvent<HTMLButtonElement>) => {
      const drag = dragRef.current;
      if (!drag || drag.pointerId !== event.pointerId) {
        return;
      }

      updateDrag(event);
      dragRef.current = null;
      const minHeight = Math.min(drag.minHeight, drag.startHeight);
      const endHeight = drag.startHeight + drag.startY - event.clientY;
      if (endHeight <= minHeight - DISMISS_DISTANCE) {
        onClose();
      }
    };

    const cancelDrag = (event: PointerEvent<HTMLButtonElement>) => {
      const drag = dragRef.current;
      if (!drag || drag.pointerId !== event.pointerId) {
        return;
      }

      setHeight(drag.previousHeight);
      dragRef.current = null;
    };

    return (
      <Box
        {...props}
        ref={ref}
        style={{ ...style, blockSize: height ?? style?.blockSize }}
        className={clsx(styles.BottomSheet, className)}>
        {showHandle && (
          <button
            type='button'
            className={styles.BottomSheetHandle}
            aria-label='바텀 시트 높이 전환'
            onPointerDown={startDrag}
            onPointerMove={updateDrag}
            onPointerUp={endDrag}
            onPointerCancel={cancelDrag}
            onLostPointerCapture={cancelDrag}
            onClick={(event) => {
              if (event.detail === 0 || !didDrag.current) {
                setHeight(
                  height === EXPANDED_HEIGHT ? undefined : EXPANDED_HEIGHT,
                );
              }
            }}
          />
        )}
        <Flex
          className={styles.BottomSheetHeader}
          align='center'
          justify='space-between'
          gap='xs'>
          <Typography
            as='h2'
            id={titleId}
            variant='heading-sm'
            color='fg-neutral'
            my='null'>
            {title}
          </Typography>
          <IconButton
            icon={<IconClose />}
            emphasis='subtle'
            size='sm'
            aria-label='닫기'
            onClick={onClose}
          />
        </Flex>
        <Box className={styles.BottomSheetContent}>
          <Box ref={bodyRef} className={styles.BottomSheetBody}>
            {children}
          </Box>
        </Box>
        {hasFooter && <Box className={styles.BottomSheetFooter}>{footer}</Box>}
      </Box>
    );
  },
);

BottomSheetPanel.displayName = 'BottomSheetPanel';
