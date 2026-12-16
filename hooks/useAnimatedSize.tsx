'use client';

import React from 'react';

const DURATION = 240;
// Smaller changes happen at once, such as each step of dragging the message box taller.
const MIN_CHANGE = 24;
// An opening dialog may still be settling on what to show. It should not be seen resizing.
const SETTLE_TIME = 300;

// Animates an element from its old size to its new one when its content changes. Its natural size
// is never set, so it is always right once the animation ends.
export default function useAnimatedSize(
  ref: React.RefObject<HTMLDivElement | null>,
  isVisible: boolean
) {
  React.useEffect(() => {
    const el = ref.current;
    if (!el || !isVisible) return;

    const openedAt = performance.now();
    const scroller = el.firstElementChild as HTMLElement | null;
    const getSize = () => ({ height: el.offsetHeight, width: el.offsetWidth });
    const getViewport = () => `${window.innerWidth}x${window.innerHeight}`;

    let size = getSize();
    let viewport = getViewport();
    let animation: Animation | null = null;

    const handleResize = () => {
      if (animation) return;

      const from = size;
      const hasViewportChanged = viewport !== getViewport();
      size = getSize();
      viewport = getViewport();

      const change = Math.max(
        Math.abs(size.height - from.height),
        Math.abs(size.width - from.width)
      );

      if (
        change < MIN_CHANGE ||
        hasViewportChanged ||
        performance.now() - openedAt < SETTLE_TIME ||
        window.matchMedia('(prefers-reduced-motion: reduce)').matches
      ) {
        return;
      }

      // Hide the scroll bar that would show up only while the content does not fit yet.
      if (scroller && scroller.scrollHeight <= scroller.clientHeight) {
        scroller.style.overflowY = 'hidden';
      }

      animation = el.animate(
        [
          { height: `${from.height}px`, maxWidth: `${from.width}px` },
          { height: `${size.height}px`, maxWidth: `${size.width}px` }
        ],
        { duration: DURATION, easing: 'ease-out' }
      );

      animation.onfinish = () => {
        animation = null;
        if (scroller) scroller.style.overflowY = '';
        // Carry on to the latest size if the content changed again in the meantime.
        handleResize();
      };
    };

    // Runs after the new size is known and before it is painted, so there is no flash of it.
    const observer = new ResizeObserver(handleResize);
    observer.observe(el);

    return () => {
      observer.disconnect();
      animation?.cancel();
      if (scroller) scroller.style.overflowY = '';
    };
  }, [ref, isVisible]);
}
