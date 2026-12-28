"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { ThemeSwitch } from "./theme-switch";
import { metaData } from "../config";

const navItems = [
  { path: "/about", name: "About" },
  { path: "/experience", name: "Experience" },
  { path: "/projects", name: "Projects" },
  { path: "/extracurriculars", name: "Extracurriculars" },
  { path: "/fun", name: "Fun" },
];

export function Navbar() {
  const pathname = usePathname();

  return (
    <header className="border-b border-line py-4">
      <nav
        aria-label="Primary"
        className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between"
      >
        <div className="flex items-center justify-between">
          <Link
            href="/"
            className="inline-flex items-center gap-2 text-small font-semibold tracking-tight text-ink transition-opacity duration-150 hover:opacity-75"
          >
            <svg
              className="size-[18px] shrink-0"
              viewBox="0 0 32 32"
              fill="none"
              aria-hidden="true"
            >
              <path
                d="M7 24V9L16 18L25 9V24"
                className="stroke-accent"
                strokeWidth="2.8"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              <circle cx="7" cy="24" r="2.8" className="fill-ink" />
              <circle cx="7" cy="9" r="2.8" className="fill-accent" />
              <circle cx="16" cy="18" r="3" className="fill-accent" />
              <circle cx="25" cy="9" r="2.8" className="fill-accent" />
              <circle cx="25" cy="24" r="2.8" className="fill-ink" />
            </svg>
            {metaData.name}
          </Link>
          <div className="sm:hidden">
            <ThemeSwitch />
          </div>
        </div>

        <div className="no-scrollbar -mx-6 flex items-center gap-x-3.5 overflow-x-auto px-6 sm:mx-0 sm:gap-x-5 sm:overflow-visible sm:px-0">
          {navItems.map(({ path, name }) => {
            const isActive = pathname === path;
            return (
              <Link
                key={path}
                href={path}
                aria-current={isActive ? "page" : undefined}
                className={`relative inline-flex min-h-[40px] shrink-0 items-center whitespace-nowrap py-1 text-meta sm:text-small transition-colors duration-150 sm:min-h-0 ${
                  isActive
                    ? "font-medium text-ink after:absolute after:inset-x-0 after:bottom-1 sm:after:-bottom-0.5 after:h-[1.5px] after:rounded-full after:bg-accent"
                    : "text-muted hover:text-ink"
                }`}
              >
                {name}
              </Link>
            );
          })}
          <div className="hidden sm:flex sm:items-center sm:pl-3 sm:border-l sm:border-line">
            <ThemeSwitch />
          </div>
        </div>
      </nav>
    </header>
  );
}
