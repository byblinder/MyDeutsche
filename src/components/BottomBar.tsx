"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";

/**
 * Bar fixed to the bottom of the screen that reserves exactly its own height
 * in the page flow, so the content can scroll clear of it and no further.
 * The bar's height changes (e.g. quiz feedback), so it is measured live.
 */
export default function BottomBar({ className, children }: { className: string; children: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  const [height, setHeight] = useState(0);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new ResizeObserver(() => setHeight(el.offsetHeight));
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <>
      <div aria-hidden style={{ height }} />
      <div ref={ref} className={`fixed inset-x-0 bottom-0 ${className}`}>
        {children}
      </div>
    </>
  );
}
