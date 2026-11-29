"use client";

import { useEffect, useState } from "react";
import type { TocItem } from "@/lib/content";

/** Sticky table of contents that highlights the section currently in view. */
export function Toc({ items }: { items: TocItem[] }) {
  const [active, setActive] = useState<string | null>(items[0]?.id ?? null);

  useEffect(() => {
    const headings = items
      .map((i) => document.getElementById(i.id))
      .filter((el): el is HTMLElement => !!el);
    if (!headings.length || !("IntersectionObserver" in window)) return;
    const obs = new IntersectionObserver(
      (entries) => {
        const visible = entries.filter((e) => e.isIntersecting).sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
        if (visible[0]) setActive(visible[0].target.id);
      },
      { rootMargin: "-90px 0px -65% 0px" }
    );
    headings.forEach((h) => obs.observe(h));
    return () => obs.disconnect();
  }, [items]);

  return (
    <nav className="toc" aria-label="On this page">
      <span className="label">On this page</span>
      <ol>
        {items.map((i) => (
          <li key={i.id}>
            <a href={`#${i.id}`} data-active={active === i.id}>
              {i.title}
            </a>
          </li>
        ))}
      </ol>
    </nav>
  );
}
