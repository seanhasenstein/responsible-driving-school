'use client';

import React from 'react';

const FOCUSABLE = 'a[href], button, input, select, textarea';

// Moves the focus into a dialog when it opens, keeps Tab inside it, and gives the focus back to
// the element that opened it when it closes.
export default function useDialogFocus(
  ref: React.RefObject<HTMLDivElement | null>,
  isVisible: boolean
) {
  React.useEffect(() => {
    if (!isVisible) return;

    const dialog = ref.current;
    const opener = document.activeElement as HTMLElement | null;
    dialog?.focus({ preventScroll: true });

    const handleTab = (event: KeyboardEvent) => {
      if (event.key !== 'Tab' || !dialog) return;

      const focusable = [...dialog.querySelectorAll<HTMLElement>(FOCUSABLE)].filter(
        el => el.tabIndex >= 0 && !el.matches(':disabled') && el.getClientRects().length > 0
      );
      if (focusable.length === 0) return;

      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      const active = document.activeElement;
      const isOutside = !dialog.contains(active);

      if (event.shiftKey && (active === first || active === dialog || isOutside)) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && (active === last || isOutside)) {
        event.preventDefault();
        first.focus();
      }
    };

    document.addEventListener('keydown', handleTab);

    return () => {
      document.removeEventListener('keydown', handleTab);
      opener?.focus({ preventScroll: true });
    };
  }, [ref, isVisible]);
}
