'use client';

import clsx from 'clsx';
import {
  createContext,
  forwardRef,
  useContext,
  useEffect,
  useId,
  useImperativeHandle,
  useMemo,
  useRef,
  useState,
  type ComponentPropsWithoutRef,
  type SyntheticEvent,
} from 'react';
import styles from '@/components/overlay/dialog/Dialog.module.scss';
import { Dimmed } from '@/components/overlay/dimmed/Dimmed';
import { Box } from '@/components/primitive/box/Box';
import { Flex } from '@/components/primitive/flex/Flex';
import { Typography } from '@/components/primitive/typography/Typography';

interface DialogOwnProps {
  open: boolean;
  onClose: () => void;
}

export type DialogProps = DialogOwnProps &
  Omit<ComponentPropsWithoutRef<'dialog'>, keyof DialogOwnProps>;
export type DialogHeaderProps = ComponentPropsWithoutRef<'div'>;
// 글자 색은 Typography color로 고정하므로, 겹치는 HTML color 속성은 제외
export type DialogTitleProps = Omit<ComponentPropsWithoutRef<'h2'>, 'color'>;
export type DialogDescriptionProps = Omit<
  ComponentPropsWithoutRef<'p'>,
  'color'
>;
export type DialogBodyProps = ComponentPropsWithoutRef<'div'>;
export type DialogFooterProps = ComponentPropsWithoutRef<'div'>;

type RegisterId = (id: string | undefined) => void;

interface DialogContextValue {
  /** Title에 id를 넘기지 않았을 때 쓰는 기본 id */
  titleId: string;
  /** Description에 id를 넘기지 않았을 때 쓰는 기본 id */
  descriptionId: string;
  setLabelId: RegisterId;
  setDescribedById: RegisterId;
}

const DialogContext = createContext<DialogContextValue | null>(null);

// Dialog 밖에서 쓰면 에러 던지기 (Dialog.Title, Dialog.Description에서 사용)
function useDialogContext(componentName: string) {
  const context = useContext(DialogContext);
  if (!context) {
    throw new Error(`${componentName}은(는) Dialog 안에서 사용해야 합니다.`);
  }
  return context;
}

// Title·Description이 정한 id를 Dialog 상태에 저장해 <dialog>의 aria-labelledby·aria-describedby에 연결 (언마운트되면 지움)
function useRegisterId(register: RegisterId, id: string) {
  useEffect(() => {
    register(id);
    return () => register(undefined);
  }, [register, id]);
}

/**
 * 딤 위에 띄우는 dialog입니다.
 *
 * 패널과 구조 칸(Header, Title, Description, Body, Footer)만 제공하며,
 * 안에 들어갈 input·버튼 등은 사용하는 쪽에서 조합합니다.
 * 자체 상태가 없으므로 `open`과 `onClose`로 열림 여부를 제어해 주세요.
 * 배경(Dimmed)을 클릭하거나 ESC를 누르면 `onClose`가 호출됩니다.
 *
 * `Dialog.Title`과 `Dialog.Description`은 스크린 리더가 읽을 수 있게 자동으로 연결됩니다.
 * 화면에 제목을 두지 않는 경우에는 `aria-label`로 dialog의 이름을 넘겨 주세요.
 */
const DialogRoot = forwardRef<HTMLDialogElement, DialogProps>(
  (
    {
      open,
      onClose,
      onCancel,
      className,
      children,
      'aria-label': ariaLabel,
      'aria-labelledby': ariaLabelledBy,
      'aria-describedby': ariaDescribedBy,
      ...props
    },
    ref,
  ) => {
    const dialogRef = useRef<HTMLDialogElement>(null);

    const titleId = useId();
    const descriptionId = useId();
    // Title·Description이 알려 준 id를 받아 <dialog>의 aria 속성에 넣음 (해당 칸이 없으면 undefined)
    const [labelId, setLabelId] = useState<string>();
    const [describedById, setDescribedById] = useState<string>();

    const contextValue = useMemo(
      () => ({ titleId, descriptionId, setLabelId, setDescribedById }),
      [titleId, descriptionId],
    );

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
      <DialogContext.Provider value={contextValue}>
        <dialog
          ref={dialogRef}
          onCancel={handleCancel}
          onClose={handleNativeClose}
          className={clsx(styles.Dialog, className)}
          aria-label={ariaLabel}
          // aria-labelledby가 aria-label보다 우선하므로, aria-label을 넘기면 Title 연결은 붙이지 않음
          aria-labelledby={ariaLabelledBy ?? (ariaLabel ? undefined : labelId)}
          aria-describedby={ariaDescribedBy ?? describedById}
          {...props}>
          {/* showModal()로 연 dialog는 top layer에 올라가므로, Dimmed는 dialog 안에 두어야 dialog 바로 뒤에 깔림 */}
          <Dimmed onClick={onClose} />
          <Flex
            direction='column'
            gap='xl'
            p='xl'
            className={styles.DialogPanel}>
            {children}
          </Flex>
        </dialog>
      </DialogContext.Provider>
    );
  },
);

DialogRoot.displayName = 'Dialog';

/**
 * `Dialog.Title`과 `Dialog.Description`을 묶는 칸입니다.
 */
export const DialogHeader = forwardRef<HTMLDivElement, DialogHeaderProps>(
  ({ className, ...props }, ref) => (
    <Flex
      ref={ref}
      direction='column'
      gap='md'
      className={clsx(styles.DialogHeader, className)}
      {...props}
    />
  ),
);

DialogHeader.displayName = 'Dialog.Header';

/**
 * dialog의 제목입니다. `Dialog` 안에서만 사용할 수 있습니다.
 * id는 자동으로 붙으며, 별도로 `id`를 넘기면 그 값으로 연결됩니다.
 */
export const DialogTitle = forwardRef<HTMLHeadingElement, DialogTitleProps>(
  ({ id, className, ...props }, ref) => {
    const { titleId, setLabelId } = useDialogContext('Dialog.Title');
    const resolvedId = id ?? titleId;
    useRegisterId(setLabelId, resolvedId);

    return (
      <Typography
        ref={ref}
        as='h2'
        id={resolvedId}
        variant='heading-sm'
        color='fg-neutral-muted'
        m='null'
        className={className}
        {...props}
      />
    );
  },
);

DialogTitle.displayName = 'Dialog.Title';

/**
 * Title 아래에 들어가는 설명란입니다. `Dialog` 안에서만 사용할 수 있습니다.
 * id는 자동으로 붙으며, 별도로 `id`를 넘기면 그 값으로 연결됩니다.
 */
export const DialogDescription = forwardRef<
  HTMLParagraphElement,
  DialogDescriptionProps
>(({ id, className, ...props }, ref) => {
  const { descriptionId, setDescribedById } =
    useDialogContext('Dialog.Description');
  const resolvedId = id ?? descriptionId;
  useRegisterId(setDescribedById, resolvedId);

  return (
    <Typography
      ref={ref}
      as='p'
      id={resolvedId}
      variant='body-md'
      color='fg-neutral-subtle'
      m='null'
      className={className}
      {...props}
    />
  );
});

DialogDescription.displayName = 'Dialog.Description';

/**
 * input, 안내 문구 등 본문 내용을 넣는 칸입니다.
 * 내용이 길면 이 칸 안에서만 스크롤되므로, 본문은 칸 밖이 아니라 이 칸 안에 넣어 주세요.
 */
export const DialogBody = forwardRef<HTMLDivElement, DialogBodyProps>(
  ({ className, ...props }, ref) => (
    <Box ref={ref} className={clsx(styles.DialogBody, className)} {...props} />
  ),
);

DialogBody.displayName = 'Dialog.Body';

/**
 * 버튼 등을 배치하는 칸입니다. 기본은 오른쪽 정렬이며, 다른 배치가 필요하면 `className`으로 덮어쓰세요.
 * 진행 버튼은 가장 오른쪽에 둡니다.
 */
export const DialogFooter = forwardRef<HTMLDivElement, DialogFooterProps>(
  ({ className, ...props }, ref) => (
    <Flex
      ref={ref}
      justify='flex-end'
      gap='xs'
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
