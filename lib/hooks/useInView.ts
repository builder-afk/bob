import { useEffect, useState, type RefObject } from "react";

interface InViewOptions {
  /** Stay true after the first time. */
  once?: boolean;
  /** Grow the screen's edges, to notice an element before it arrives. */
  margin?: string;
  /** How much of the element must show, from 0 to 1. */
  amount?: number;
}

/** Whether an element is on the screen. */
export function useInView(ref: RefObject<Element | null>, { once = false, margin = "0px", amount = 0 }: InViewOptions = {}) {
  const [inView, setInView] = useState(false);

  useEffect(() => {
    if (!ref.current) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        setInView(entry.isIntersecting);
        if (entry.isIntersecting && once) observer.disconnect();
      },
      { rootMargin: margin, threshold: amount },
    );
    observer.observe(ref.current);
    return () => observer.disconnect();
  }, [ref, once, margin, amount]);

  return inView;
}
