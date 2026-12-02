"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { Close, Download, Menu } from "./icons";
import { TrackedLink } from "./Tracked";
import { NAV } from "@/lib/nav";


export function SiteHeader({ name, cvPath }: { name: string; cvPath?: string }) {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => setOpen(false), [pathname]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  const isActive = (href: string) => (href === "/" ? pathname === "/" : pathname.startsWith(href));
  const initials = name
    .replace(/[^A-Za-z ]/g, " ")
    .split(/\s+|(?=[A-Z])/)
    .filter(Boolean)
    .slice(0, 2)
    .map((w) => w[0]!.toUpperCase())
    .join("");

  return (
    <header className="site-header" data-scrolled={scrolled} data-open={open}>
      <div className="container header-inner">
        <Link href="/" className="brand" aria-label={`${name} — home`}>
          <span className="brand-mark" aria-hidden="true">{initials || "PM"}</span>
          <span>{name}</span>
        </Link>

        <nav className="nav" id="primary-nav" aria-label="Primary">
          {NAV.map((item) => (
            <Link key={item.href} href={item.href} aria-current={isActive(item.href) ? "page" : undefined}>
              {item.label}
            </Link>
          ))}
          {cvPath && (
            <TrackedLink className="nav-cv" href={cvPath} download event="cv_download" eventData={{ from: "mobile-nav" }}>
              Download CV
            </TrackedLink>
          )}
        </nav>

        <div className="header-actions">
          {cvPath && (
            <TrackedLink
              className="btn btn-sm btn-cv-desktop"
              href={cvPath}
              download
              event="cv_download"
              eventData={{ from: "header" }}
            >
              <Download />
              CV
            </TrackedLink>
          )}
          <button
            type="button"
            className="menu-toggle"
            aria-expanded={open}
            aria-controls="primary-nav"
            aria-label={open ? "Close menu" : "Open menu"}
            onClick={() => setOpen((o) => !o)}
          >
            {open ? <Close /> : <Menu />}
          </button>
        </div>
      </div>
    </header>
  );
}
