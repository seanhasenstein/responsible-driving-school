'use client';

import React from 'react';
import classNames from 'classnames';

import usePreventBodyScroll from '@/hooks/usePreventBodyScroll';

import styles from './Modal.module.css';
import useAnimatedSize from '@/hooks/useAnimatedSize';
import useDialogFocus from '@/hooks/useDialogFocus';
import { useOutsideClick } from '@/hooks/useOutsideClick';
import useEscapeKeyClick from '@/hooks/useEscapeKeyClick';

type Props = {
  children: React.ReactNode;
  closeModal: () => void;
  customModalClassName?: string;
  disableOutsideClick?: boolean;
  isVisible: boolean;
  // Names the dialog for screen readers.
  label: string;
};

export default function Modal({
  children,
  closeModal,
  customModalClassName,
  disableOutsideClick = false,
  isVisible,
  label
}: Props) {
  const modalRef = React.useRef<HTMLDivElement>(null);

  usePreventBodyScroll({ preventScroll: isVisible });
  useOutsideClick(modalRef, closeModal, disableOutsideClick);
  useEscapeKeyClick(closeModal);
  useDialogFocus(modalRef, isVisible);
  useAnimatedSize(modalRef, isVisible);

  return (
    <div className={classNames(styles.modalOverlay, { [styles.isVisible]: isVisible })}>
      <div
        ref={modalRef}
        role="dialog"
        aria-modal="true"
        aria-label={label}
        tabIndex={-1}
        className={classNames(styles.modalContainer, customModalClassName)}
      >
        <div className={styles.modal}>{children}</div>
      </div>
    </div>
  );
}
