import {
  useLayoutEffect,
  useRef,
  type KeyboardEvent,
  type SyntheticEvent,
} from 'react';

interface ModalOverlayOptions {
  open: boolean;
  onClose: () => void;
  onCancel?: (event: SyntheticEvent<HTMLDialogElement>) => void;
  onKeyDown?: (event: KeyboardEvent<HTMLDialogElement>) => void;
}

// 모달이 겹치면 마지막 모달이 닫힐 때 페이지 스크롤을 복구합니다.
let openCount = 0;
let previousOverflow = '';

export function useModalOverlay({
  open,
  onClose,
  onCancel,
  onKeyDown,
}: ModalOverlayOptions) {
  const ref = useRef<HTMLDialogElement>(null);

  useLayoutEffect(() => {
    const dialog = ref.current;
    if (!dialog || !open) {
      return;
    }

    // 브라우저가 모달 안으로 포커스를 옮기고 배경과의 상호작용을 제한합니다.
    if (!dialog.open) {
      dialog.showModal();
    }
    if (openCount === 0) {
      previousOverflow = document.body.style.overflow;
      document.body.style.overflow = 'hidden';
    }
    openCount += 1;

    return () => {
      // 언마운트로 닫힐 때도 요소가 사라지기 전에 포커스를 복구합니다.
      dialog.close();
      openCount -= 1;
      if (openCount === 0) {
        document.body.style.overflow = previousOverflow;
      }
    };
  }, [open]);

  const handleKeyDown = (event: KeyboardEvent<HTMLDialogElement>) => {
    onKeyDown?.(event);
    if (event.key !== 'Tab' || event.defaultPrevented) {
      return;
    }

    const dialog = event.currentTarget;
    const controls = Array.from(
      dialog.querySelectorAll<HTMLElement>(
        'a[href], button, input, select, textarea, [tabindex], [contenteditable="true"]',
      ),
    ).filter(
      (element) =>
        element.tabIndex >= 0 &&
        !element.matches(':disabled') &&
        !element.closest('[inert]') &&
        element.checkVisibility({ visibilityProperty: true }),
    );
    const first = controls[0];
    const last = controls[controls.length - 1];
    const boundary = event.shiftKey ? first : last;
    if (!first || dialog.ownerDocument.activeElement === boundary) {
      event.preventDefault();
      (event.shiftKey ? last : first)?.focus();
    }
  };

  const handleCancel = (event: SyntheticEvent<HTMLDialogElement>) => {
    if (event.target !== event.currentTarget) {
      return;
    }
    onCancel?.(event);
    event.preventDefault();
    onClose();
  };

  // form method="dialog"로 닫힌 경우만 동기화하고, 다시 열린 뒤 도착한 close 이벤트는 무시합니다.
  const handleClose = (event: SyntheticEvent<HTMLDialogElement>) => {
    if (open && !event.currentTarget.open) {
      onClose();
    }
  };

  return {
    ref,
    onKeyDown: handleKeyDown,
    onCancel: handleCancel,
    onClose: handleClose,
  };
}
