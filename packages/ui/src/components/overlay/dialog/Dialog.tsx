'use client';

import clsx from 'clsx';
import {
  forwardRef,
  useEffect,
  useImperativeHandle,
  useRef,
  type ComponentPropsWithoutRef,
  type SyntheticEvent,
} from 'react';
import styles from './Dialog.module.scss';

interface DialogOwnProps {
  open: boolean;
  onClose: () => void;
}

export type DialogProps = DialogOwnProps &
  Omit<ComponentPropsWithoutRef<'dialog'>, keyof DialogOwnProps>;
export type DialogHeaderProps = ComponentPropsWithoutRef<'div'>;
export type DialogTitleProps = ComponentPropsWithoutRef<'h2'>;
export type DialogDescriptionProps = ComponentPropsWithoutRef<'p'>;
export type DialogBodyProps = ComponentPropsWithoutRef<'div'>;
export type DialogFooterProps = ComponentPropsWithoutRef<'div'>;

/**
 * 딤 위에 띄우는 dialog입니다.
 *
 * 패널과 구조 칸(Header, Title, Description, Body, Footer)만 제공하며,
 * 안에 들어갈 input·버튼 등은 사용하는 쪽에서 조합합니다.
 * 자체 상태가 없으므로 `open`과 `onClose`로 열림 여부를 제어해 주세요.
 */
const DialogRoot = forwardRef<HTMLDialogElement, DialogProps>(
  ({ open, onClose, onCancel, className, children, ...props }, ref) => {
    const dialogRef = useRef<HTMLDialogElement>(null);

    // <dialog>에는 내부 ref가 붙어 있으므로, 외부 ref도 같은 요소를 가리키도록 전달 (외부의 별도 ref를 넘길 때를 대비)
    useImperativeHandle(ref, () => dialogRef.current as HTMLDialogElement);

    useEffect(() => {
      const dialog = dialogRef.current;
      if (!dialog) {
        return;
      }

      if (open && !dialog.open) {
        dialog.showModal();
      }
      if (!open && dialog.open) {
        dialog.close();
      }
    }, [open]);

    // showModal()은 페이지 스크롤을 막지 않아 열려 있는 동안 직접 잠금
    // 열린 채로 언마운트될 때도 cleanup에서 복구됨
    useEffect(() => {
      if (!open) {
        return;
      }

      const { overflow } = document.body.style;
      document.body.style.overflow = 'hidden';

      return () => {
        document.body.style.overflow = overflow;
      };
    }, [open]);

    // ESC로 브라우저가 직접 닫으면 open 값과 어긋나므로 막고 onClose로 위임
    const handleCancel = (event: SyntheticEvent<HTMLDialogElement>) => {
      onCancel?.(event);
      event.preventDefault();
      onClose();
    };

    // form method="dialog" 등 다른 경로로 닫혔는데 open이 아직 true면 동기화
    const handleNativeClose = () => {
      if (open) {
        onClose();
      }
    };

    return (
      <dialog
        ref={dialogRef}
        onCancel={handleCancel}
        onClose={handleNativeClose}
        className={clsx(styles.Dialog, className)}
        {...props}>
        <div className={styles.DialogPanel}>{children}</div>
      </dialog>
    );
  },
);

DialogRoot.displayName = 'Dialog';

/** `Dialog.Title`과 `Dialog.Description`을 묶는 칸입니다. */
export const DialogHeader = forwardRef<HTMLDivElement, DialogHeaderProps>(
  ({ className, ...props }, ref) => (
    <div
      ref={ref}
      className={clsx(styles.DialogHeader, className)}
      {...props}
    />
  ),
);

DialogHeader.displayName = 'Dialog.Header';

/** dialog의 제목입니다. */
export const DialogTitle = forwardRef<HTMLHeadingElement, DialogTitleProps>(
  ({ className, ...props }, ref) => (
    <h2
      ref={ref}
      className={clsx(styles.DialogTitle, 'typo-heading-sm', className)}
      {...props}
    />
  ),
);

DialogTitle.displayName = 'Dialog.Title';

/** Title 아래에 들어가는 설명란입니다. */
export const DialogDescription = forwardRef<
  HTMLParagraphElement,
  DialogDescriptionProps
>(({ className, ...props }, ref) => (
  <p
    ref={ref}
    className={clsx(styles.DialogDescription, 'typo-body-md', className)}
    {...props}
  />
));

DialogDescription.displayName = 'Dialog.Description';

/** input, 안내 문구 등 본문 내용을 넣는 칸입니다. */
export const DialogBody = forwardRef<HTMLDivElement, DialogBodyProps>(
  ({ className, ...props }, ref) => (
    <div ref={ref} className={clsx(styles.DialogBody, className)} {...props} />
  ),
);

DialogBody.displayName = 'Dialog.Body';

/**
 * 버튼 등을 배치하는 칸입니다. 기본은 오른쪽 정렬이며, 다른 배치가 필요하면 `className`으로 덮어쓰세요.
 * 진행 버튼은 가장 오른쪽에 둡니다.
 */
export const DialogFooter = forwardRef<HTMLDivElement, DialogFooterProps>(
  ({ className, ...props }, ref) => (
    <div
      ref={ref}
      className={clsx(styles.DialogFooter, className)}
      {...props}
    />
  ),
);

DialogFooter.displayName = 'Dialog.Footer';

export const Dialog = Object.assign(DialogRoot, {
  Header: DialogHeader,
  Title: DialogTitle,
  Description: DialogDescription,
  Body: DialogBody,
  Footer: DialogFooter,
});
