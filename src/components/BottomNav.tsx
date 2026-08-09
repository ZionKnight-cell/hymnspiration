"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import type { ReactNode } from "react";

interface NavItem {
  href: string;
  label: string;
  icon: ReactNode;
}

/** Simple inline icons keep the bundle small and avoid an icon dependency. */
const strokeProps = {
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 1.75,
  strokeLinecap: "round" as const,
  strokeLinejoin: "round" as const,
};

const NAV_ITEMS: NavItem[] = [
  {
    href: "/agenda",
    label: "Agenda",
    icon: (
      <svg viewBox="0 0 24 24" {...strokeProps} aria-hidden="true" className="size-6">
        <path d="M4 5h16v15H4z" />
        <path d="M8 3v4M16 3v4M4 10h16M8 14h5" />
      </svg>
    ),
  },
  {
    href: "/lyrics",
    label: "Lyrics",
    icon: (
      <svg viewBox="0 0 24 24" {...strokeProps} aria-hidden="true" className="size-6">
        <path d="M4 5c2.5 0 5 .6 8 2v13c-3-1.4-5.5-2-8-2z" />
        <path d="M20 5c-2.5 0-5 .6-8 2v13c3-1.4 5.5-2 8-2z" />
      </svg>
    ),
  },
  {
    href: "/detective",
    label: "Detective",
    icon: (
      <svg viewBox="0 0 24 24" {...strokeProps} aria-hidden="true" className="size-6">
        <circle cx="11" cy="11" r="6" />
        <path d="M20 20l-4.5-4.5" />
      </svg>
    ),
  },
  {
    href: "/scramble",
    label: "Scramble",
    icon: (
      <svg viewBox="0 0 24 24" {...strokeProps} aria-hidden="true" className="size-6">
        <path d="M4 6h10M4 12h16M4 18h7" />
        <path d="M17 4l3 2-3 2M15 16l3 2-3 2" />
      </svg>
    ),
  },
  {
    href: "/wall",
    label: "Wall",
    icon: (
      <svg viewBox="0 0 24 24" {...strokeProps} aria-hidden="true" className="size-6">
        <path d="M4 5h16v6H4zM4 13h7v6H4zM13 13h7v6h-7z" />
      </svg>
    ),
  },
];

export function BottomNav() {
  const pathname = usePathname();

  return (
    <nav
      aria-label="Main"
      className="fixed inset-x-0 bottom-0 z-20 border-t border-line bg-surface/95 pb-[env(safe-area-inset-bottom)] backdrop-blur"
    >
      <ul className="mx-auto flex w-full max-w-screen-sm">
        {NAV_ITEMS.map((item) => {
          const isActive = pathname === item.href || pathname.startsWith(`${item.href}/`);
          return (
            <li key={item.href} className="flex-1">
              <Link
                href={item.href}
                aria-current={isActive ? "page" : undefined}
                className={`flex min-h-16 flex-col items-center justify-center gap-1 px-1 py-2 text-[0.7rem] font-medium ${
                  isActive ? "text-accent" : "text-ink-muted"
                }`}
              >
                {item.icon}
                <span>{item.label}</span>
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
