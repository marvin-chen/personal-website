"use client";

import React from "react";
import { FaGithub, FaInstagram, FaLinkedinIn } from "react-icons/fa6";
import { TbMailFilled } from "react-icons/tb";
import { metaData, socialLinks } from "app/config";

const YEAR = new Date().getFullYear();

const links = [
  { href: socialLinks.github, label: "GitHub", icon: FaGithub },
  { href: socialLinks.linkedin, label: "LinkedIn", icon: FaLinkedinIn },
  { href: socialLinks.instagram, label: "Instagram", icon: FaInstagram },
  { href: socialLinks.email, label: "Email", icon: TbMailFilled },
];

export default function Footer() {
  return (
    <footer className="mt-16 border-t border-line py-8">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <p className="text-meta text-muted">
          <time>© {YEAR}</time>{" "}
          <a
            href={socialLinks.github}
            target="_blank"
            rel="noopener noreferrer"
            className="text-ink transition-colors duration-150 hover:text-accent"
          >
            {metaData.name}
          </a>
        </p>

        <div className="flex items-center gap-1.5">
          {links.map(({ href, label, icon: Icon }) => (
            <a
              key={label}
              href={href}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={label}
              title={label}
              className="inline-flex size-10 sm:size-8 items-center justify-center rounded-control text-muted transition-[color,background-color,transform] duration-150 ease-out hover:bg-surface-2 hover:text-ink active:scale-[0.95]"
            >
              <Icon className="size-4" aria-hidden="true" />
            </a>
          ))}
        </div>
      </div>
    </footer>
  );
}
