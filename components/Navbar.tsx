"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";

const NAV_LINKS = [
  { label: "Home",        href: "https://www.triibe.org/" },
  { label: "TRIIBE Talk", href: "https://www.triibe.org/triibetalk" },
  { label: "Fellowship",  href: "https://www.triibe.org/fellowship" },
  { label: "TRIIBE I00",  href: "https://www.triibe.org/triibe100" },
  { label: "Summit",      href: "https://www.triibe.org/summit" },
  { label: "Reports",     href: "/reports", active: true },
  { label: "About us",    href: "https://www.triibe.org/about" },
];

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <nav className="sticky top-0 z-50 w-full border-b border-[#E5E5E5] bg-white">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-8 py-4">
        {/* Logo */}
        <a href="https://www.triibe.org/" className="shrink-0">
          <Image
            src="https://www.triibe.org/_next/image?url=%2Fimages%2Fhome%2Fheader1.png&w=128&q=75"
            alt="TRIIBE"
            width={80}
            height={32}
            priority
          />
        </a>

        {/* Desktop center links */}
        <div className="hidden items-center gap-7 lg:flex">
          {NAV_LINKS.map(({ label, href, active }) => (
            <a
              key={label}
              href={href}
              className={`text-sm transition-colors hover:text-[#1A6B3C] ${
                active ? "font-semibold text-[#1A6B3C]" : "text-[#111111]"
              }`}
            >
              {label}
            </a>
          ))}
        </div>

        {/* Desktop right buttons */}
        <div className="hidden items-center gap-3 lg:flex">
          <a
            href="https://donate.rayzeapp.com/orgs/tIbe07j0XKkLQezHHXoz"
            className="rounded-full border-[1.5px] border-[#1A6B3C] bg-transparent px-4 py-1.5 text-sm text-[#1A6B3C] transition-colors hover:bg-[#EAF3DE]"
          >
            Donate
          </a>
          <a
            href="https://www.triibe.org/apply"
            className="rounded-full bg-[#1A6B3C] px-4 py-1.5 text-sm text-white transition-colors hover:bg-[#145530]"
          >
            Apply
          </a>
        </div>

        {/* Mobile hamburger */}
        <button
          className="flex flex-col gap-1.5 lg:hidden"
          onClick={() => setMenuOpen(o => !o)}
          aria-label="Toggle menu"
        >
          <span className={`block h-0.5 w-6 bg-[#111111] transition-all ${menuOpen ? "translate-y-2 rotate-45" : ""}`} />
          <span className={`block h-0.5 w-6 bg-[#111111] transition-all ${menuOpen ? "opacity-0" : ""}`} />
          <span className={`block h-0.5 w-6 bg-[#111111] transition-all ${menuOpen ? "-translate-y-2 -rotate-45" : ""}`} />
        </button>
      </div>

      {/* Mobile dropdown */}
      {menuOpen && (
        <div className="border-t border-[#E5E5E5] bg-white px-8 pb-6 pt-4 lg:hidden">
          <div className="flex flex-col gap-4">
            {NAV_LINKS.map(({ label, href, active }) => (
              <a
                key={label}
                href={href}
                onClick={() => setMenuOpen(false)}
                className={`text-sm transition-colors hover:text-[#1A6B3C] ${
                  active ? "font-semibold text-[#1A6B3C]" : "text-[#111111]"
                }`}
              >
                {label}
              </a>
            ))}
            <div className="mt-2 flex flex-col gap-3">
              <a
                href="https://donate.rayzeapp.com/orgs/tIbe07j0XKkLQezHHXoz"
                className="rounded-full border-[1.5px] border-[#1A6B3C] bg-transparent px-4 py-2 text-center text-sm text-[#1A6B3C] hover:bg-[#EAF3DE]"
              >
                Donate
              </a>
              <a
                href="https://www.triibe.org/apply"
                className="rounded-full bg-[#1A6B3C] px-4 py-2 text-center text-sm text-white hover:bg-[#145530]"
              >
                Apply
              </a>
            </div>
          </div>
        </div>
      )}
    </nav>
  );
}
