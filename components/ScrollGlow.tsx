"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";

/**
 * While the page is being scrolled, the paragraph or list item in the middle of the screen
 * gets a soft light-orange background (class "reading"); it fades when scrolling stops.
 */
export function ScrollGlow() {
  const pathname = usePathname();

  useEffect(() => {
    const root = document.documentElement;
    let timer: ReturnType<typeof setTimeout> | undefined;
    const onScroll = () => {
      root.dataset.scrolling = "true";
      if (timer) clearTimeout(timer);
      timer = setTimeout(() => (root.dataset.scrolling = "false"), 700);
    };
    window.addEventListener("scroll", onScroll, { passive: true });

    const targets = Array.from(document.querySelectorAll<HTMLElement>("main p, main li")).filter(
      (t) => !t.closest("nav, .toc, header, footer, .method-step ul")
    );
    let obs: IntersectionObserver | undefined;
    if ("IntersectionObserver" in window) {
      obs = new IntersectionObserver(
        (entries) => entries.forEach((e) => e.target.classList.toggle("reading", e.isIntersecting)),
        { rootMargin: "-42% 0px -42% 0px" }
      );
      targets.forEach((t) => obs!.observe(t));
    }
    return () => {
      window.removeEventListener("scroll", onScroll);
      if (timer) clearTimeout(timer);
      obs?.disconnect();
      targets.forEach((t) => t.classList.remove("reading"));
    };
  }, [pathname]);

  return null;
}
