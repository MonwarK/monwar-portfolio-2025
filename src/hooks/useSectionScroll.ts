import { RefObject, useCallback, useEffect, useRef } from "react";
import { animate, AnimationPlaybackControls } from "motion/react";

const EASE = [0.65, 0, 0.35, 1] as const;
const DURATION = 1;
/** Quiet time (ms) that marks the end of a wheel / trackpad gesture. */
const GESTURE_GAP = 180;
const WHEEL_THRESHOLD = 20;
const SWIPE_THRESHOLD = 50;
/** Pixel tolerance for "at the edge of a section". */
const EDGE = 2;

/**
 * One scroll gesture = one section.
 *
 * Wheel, touch swipes and keyboard are intercepted and the page animates to
 * the next/previous section. If a section is taller than the viewport, you
 * scroll through it normally first, and the next gesture after reaching its
 * edge moves to the neighbouring section.
 */
export function useSectionScroll(
  sections: RefObject<HTMLElement | null>[]
) {
  const animating = useRef(false);
  const controls = useRef<AnimationPlaybackControls | null>(null);

  const getEls = useCallback(
    () => sections.map((r) => r.current).filter(Boolean) as HTMLElement[],
    // eslint-disable-next-line react-hooks/exhaustive-deps
    []
  );

  const topOf = (el: HTMLElement) =>
    el.getBoundingClientRect().top + window.scrollY;

  const scrollToY = useCallback((y: number) => {
    const maxY = document.documentElement.scrollHeight - window.innerHeight;
    const target = Math.max(0, Math.min(y, maxY));
    const reduce = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    controls.current?.stop();

    if (reduce) {
      window.scrollTo(0, target);
      animating.current = false;
      return;
    }

    animating.current = true;
    controls.current = animate(window.scrollY, target, {
      duration: DURATION,
      ease: EASE,
      onUpdate: (v) => window.scrollTo(0, v),
      onComplete: () => {
        animating.current = false;
      },
    });
  }, []);

  /** Go to a section. When arriving from below, land at the bottom of tall sections. */
  const scrollToIndex = useCallback(
    (index: number, fromBelow = false) => {
      const el = getEls()[index];
      if (!el) return;
      const top = topOf(el);
      const tall = el.offsetHeight > window.innerHeight + EDGE;
      scrollToY(
        fromBelow && tall ? top + el.offsetHeight - window.innerHeight : top
      );
    },
    [getEls, scrollToY]
  );

  useEffect(() => {
    const currentIndex = () => {
      const y = window.scrollY;
      let idx = 0;
      getEls().forEach((el, i) => {
        if (topOf(el) <= y + EDGE) idx = i;
      });
      return idx;
    };

    /** Pixels left to scroll inside the current section in a direction. */
    const remainingWithin = (dir: number) => {
      const el = getEls()[currentIndex()];
      if (!el) return 0;
      const rect = el.getBoundingClientRect();
      return dir > 0 ? rect.bottom - window.innerHeight : -rect.top;
    };

    const step = (dir: number) => {
      const target = currentIndex() + dir;
      if (target < 0 || target >= getEls().length) return;
      scrollToIndex(target, dir < 0);
    };

    // ---- Wheel / trackpad ----
    let lastWheel = 0;
    let gestureHandled = false;
    let accum = 0;

    const onWheel = (e: WheelEvent) => {
      if (e.ctrlKey) return; // pinch-zoom
      if (Math.abs(e.deltaX) > Math.abs(e.deltaY)) return; // horizontal

      const now = performance.now();
      if (now - lastWheel > GESTURE_GAP) {
        gestureHandled = false;
        accum = 0;
      }
      lastWheel = now;

      const dir = Math.sign(e.deltaY);
      if (!dir) return;

      if (animating.current) {
        e.preventDefault();
        return;
      }

      // Inside a tall section: scroll natively, but never past its edge.
      const remaining = remainingWithin(dir);
      if (remaining > EDGE) {
        gestureHandled = true;
        const delta =
          e.deltaMode === 1
            ? e.deltaY * 16
            : e.deltaMode === 2
            ? e.deltaY * window.innerHeight
            : e.deltaY;
        if (Math.abs(delta) <= remaining) return;
        e.preventDefault();
        window.scrollBy(0, dir * remaining);
        return;
      }

      e.preventDefault();
      if (gestureHandled) return; // swallow trackpad inertia

      accum += e.deltaY;
      if (Math.abs(accum) >= WHEEL_THRESHOLD) {
        gestureHandled = true;
        step(dir);
      }
    };

    // ---- Touch ----
    let startX = 0;
    let startY = 0;
    let lastY = 0;
    let touchNative = false;
    let horizontal = false;

    const onTouchStart = (e: TouchEvent) => {
      startX = e.touches[0].clientX;
      startY = lastY = e.touches[0].clientY;
      touchNative = false;
      horizontal = false;
    };

    const onTouchMove = (e: TouchEvent) => {
      const x = e.touches[0].clientX;
      const y = e.touches[0].clientY;
      lastY = y;

      if (Math.abs(x - startX) > Math.abs(y - startY)) {
        horizontal = true; // e.g. swiping the projects carousel
        return;
      }
      if (animating.current) {
        e.preventDefault();
        return;
      }

      const dir = Math.sign(startY - y);
      if (!dir) return;
      if (remainingWithin(dir) > EDGE) {
        touchNative = true;
        return;
      }
      if (!touchNative) e.preventDefault();
    };

    const onTouchEnd = () => {
      if (animating.current || touchNative || horizontal) return;
      const total = startY - lastY;
      if (Math.abs(total) > SWIPE_THRESHOLD) step(Math.sign(total));
    };

    // ---- Keyboard ----
    const onKeyDown = (e: KeyboardEvent) => {
      const t = e.target as HTMLElement;
      if (
        t.isContentEditable ||
        ["INPUT", "TEXTAREA", "SELECT"].includes(t.tagName)
      )
        return;

      let dir = 0;
      switch (e.key) {
        case "ArrowDown":
        case "PageDown":
          dir = 1;
          break;
        case "ArrowUp":
        case "PageUp":
          dir = -1;
          break;
        case " ":
          if (["BUTTON", "A"].includes(t.tagName)) return;
          dir = e.shiftKey ? -1 : 1;
          break;
        case "Home":
          e.preventDefault();
          scrollToIndex(0);
          return;
        case "End":
          e.preventDefault();
          scrollToIndex(getEls().length - 1);
          return;
        default:
          return;
      }

      if (animating.current) {
        e.preventDefault();
        return;
      }
      if (remainingWithin(dir) > EDGE) return; // native scroll in tall section
      e.preventDefault();
      step(dir);
    };

    // ---- Keep aligned on resize ----
    let resizeTimer: ReturnType<typeof setTimeout>;
    const onResize = () => {
      clearTimeout(resizeTimer);
      resizeTimer = setTimeout(() => {
        if (animating.current) return;
        const el = getEls()[currentIndex()];
        if (el && el.offsetHeight <= window.innerHeight + EDGE) {
          window.scrollTo(0, topOf(el));
        }
      }, 150);
    };

    window.addEventListener("wheel", onWheel, { passive: false });
    window.addEventListener("touchstart", onTouchStart, { passive: true });
    window.addEventListener("touchmove", onTouchMove, { passive: false });
    window.addEventListener("touchend", onTouchEnd);
    window.addEventListener("keydown", onKeyDown);
    window.addEventListener("resize", onResize);

    return () => {
      window.removeEventListener("wheel", onWheel);
      window.removeEventListener("touchstart", onTouchStart);
      window.removeEventListener("touchmove", onTouchMove);
      window.removeEventListener("touchend", onTouchEnd);
      window.removeEventListener("keydown", onKeyDown);
      window.removeEventListener("resize", onResize);
      clearTimeout(resizeTimer);
      controls.current?.stop();
    };
  }, [getEls, scrollToIndex]);

  return { scrollToIndex };
}
