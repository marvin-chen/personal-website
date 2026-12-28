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
    <header className="border-b border-line py-5">
      <nav
        aria-label="Primary"
        className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between"
      >
        <div className="flex items-center justify-between">
          <Link
            href="/"
            className="text-small font-semibold tracking-tight text-ink"
          >
            {metaData.name}
          </Link>
          <div className="sm:hidden">
            <ThemeSwitch />
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-x-5 gap-y-2">
          {navItems.map(({ path, name }) => {
            const isActive = pathname === path;
            return (
              <Link
                key={path}
                href={path}
                aria-current={isActive ? "page" : undefined}
                className={`text-small ${
                  isActive ? "font-medium text-ink" : "text-muted hover:text-ink"
                }`}
              >
                {name}
              </Link>
            );
          })}
          <div className="hidden sm:flex sm:items-center sm:pl-2 sm:border-l sm:border-line">
            <ThemeSwitch />
          </div>
        </div>
      </nav>
    </header>
  );
}
