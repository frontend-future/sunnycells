import { useRef } from "react";

/* Touch handlers: a horizontal drag of 40px or more calls onStep(1) for a left swipe, onStep(-1) for a right one. */
export function useSwipe(onStep: (dir: 1 | -1) => void) {
  const x = useRef<number | null>(null);
  const y = useRef(0);
  return {
    onTouchStart: (e: React.TouchEvent) => { x.current = e.touches[0].clientX; y.current = e.touches[0].clientY; },
    onTouchEnd: (e: React.TouchEvent) => {
      if (x.current === null) return;
      const dx = e.changedTouches[0].clientX - x.current;
      const dy = e.changedTouches[0].clientY - y.current;
      x.current = null;
      if (Math.abs(dx) >= 40 && Math.abs(dx) > Math.abs(dy)) onStep(dx < 0 ? 1 : -1);
    },
  };
}
