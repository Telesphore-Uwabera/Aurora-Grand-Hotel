import { useEffect } from "react";

type RevealOptions = {
  /**
   * Intersection observer threshold(s).
   * @default 0.18
   */
  threshold?: number | number[];
  /**
   * Root margin for the observer.
   * @default "0px 0px -12% 0px"
   */
  rootMargin?: string;
  /**
   * Delay between each reveal in milliseconds.
   * @default 80
   */
  stagger?: number;
  /**
   * Should the animation run only once.
   * @default true
   */
  once?: boolean;
};

const defaultOptions: Required<Omit<RevealOptions, "once">> & { once: RevealOptions["once"] } =
  {
    threshold: 0.18,
    rootMargin: "0px 0px -12% 0px",
    stagger: 80,
    once: true,
  };

export function useReveal(options?: RevealOptions) {
  useEffect(() => {
    const merged = { ...defaultOptions, ...options };
    const elements = Array.from(
      document.querySelectorAll<HTMLElement>(".reveal"),
    );
    if (!elements.length) {
      return;
    }

    const timeouts = new Map<Element, number>();

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          const el = entry.target as HTMLElement;
          if (entry.isIntersecting) {
            const orderAttr = el.dataset.revealOrder;
            const order =
              orderAttr !== undefined ? Number(orderAttr) || 0 : elements.indexOf(el);
            const delay =
              Number(el.dataset.revealDelay) ||
              Math.max(order, 0) * merged.stagger;

            const existing = timeouts.get(el);
            if (existing) {
              window.clearTimeout(existing);
            }

            const timeout = window.setTimeout(() => {
              el.classList.add("show");
            }, delay);
            timeouts.set(el, timeout);

            if (merged.once !== false) {
              observer.unobserve(el);
            }
          } else if (merged.once === false) {
            const existing = timeouts.get(el);
            if (existing) {
              window.clearTimeout(existing);
            }
            el.classList.remove("show");
          }
        });
      },
      {
        threshold: merged.threshold,
        rootMargin: merged.rootMargin,
      },
    );

    elements.forEach((element) => {
      element.classList.remove("show");
      observer.observe(element);
    });

    return () => {
      observer.disconnect();
      timeouts.forEach((timeout) => window.clearTimeout(timeout));
      timeouts.clear();
    };
  }, [options?.once, options?.rootMargin, options?.stagger, options?.threshold]);
}

export default useReveal;

