"use client";

import { useEffect } from "react";

/** Adds data-scrolling="true" to <html> while the page is being scrolled, and the scroll progress as --scroll. */
export function ScrollGlow() {
  useEffect(() => {
    const root = document.documentElement;
    let timer: ReturnType<typeof setTimeout> | undefined;
    let frame = 0;
    const onScroll = () => {
      root.dataset.scrolling = "true";
      if (timer) clearTimeout(timer);
      timer = setTimeout(() => (root.dataset.scrolling = "false"), 700);
      if (!frame) {
        frame = requestAnimationFrame(() => {
          frame = 0;
          const max = root.scrollHeight - window.innerHeight;
          root.style.setProperty("--scroll", String(max > 0 ? Math.min(1, window.scrollY / max) : 0));
        });
      }
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      if (timer) clearTimeout(timer);
      if (frame) cancelAnimationFrame(frame);
    };
  }, []);
  return (
    <>
      <div className="scroll-glow" aria-hidden="true" />
      <div className="scroll-bar" aria-hidden="true" />
    </>
  );
}
