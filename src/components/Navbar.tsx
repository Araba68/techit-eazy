'use client';

import Link from 'next/link';
import Image from 'next/image';
import { useState } from 'react';

const navItems = [
  { href: '/', label: 'Home' },
  { href: '/about', label: 'About' },
  { href: '/programmes', label: 'Our Programmes' },
  { href: '/approach', label: 'How We Work' },
  { href: '/impact', label: 'Impact' },
  { href: '/partner-with-us', label: 'Partner With Us' },
];

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-slate-200/80 bg-white/90 backdrop-blur-md">
      <nav className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3 sm:px-6 lg:px-8" aria-label="Main navigation">
        <Link href="/" className="flex items-center gap-3" aria-label="TechIT Eazy home">
          <div className="relative h-10 w-10 overflow-hidden rounded-full border border-sky-200 bg-sky-50">
            <Image src="/TechIT Eazy logo.jpg" alt="TechIT Eazy logo" fill className="object-cover" priority />
          </div>
          <div>
            <span className="block text-lg font-black tracking-tight text-slate-900">TechIT Eazy</span>
            <span className="block text-[10px] font-semibold uppercase tracking-[0.18em] text-sky-700">
              Hands-on EdTech
            </span>
          </div>
        </Link>

        <button
          type="button"
          aria-expanded={menuOpen}
          aria-controls="mobile-menu"
          className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-slate-200 text-slate-700 lg:hidden"
          onClick={() => setMenuOpen((value) => !value)}
        >
          <span className="sr-only">Toggle navigation</span>
          <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1.8">
            <path d="M4 7h16M4 12h16M4 17h16" strokeLinecap="round" />
          </svg>
        </button>

        <div className="hidden items-center gap-2 lg:flex">
          {navItems.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="rounded-full px-3 py-2 text-sm font-semibold text-slate-700 transition hover:bg-sky-50 hover:text-sky-700"
            >
              {item.label}
            </Link>
          ))}
        </div>
      </nav>

      {menuOpen ? (
        <div id="mobile-menu" className="border-t border-slate-200 bg-white lg:hidden">
          <div className="mx-auto flex max-w-7xl flex-col px-4 py-3 sm:px-6">
            {navItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="rounded-xl px-3 py-2 text-base font-semibold text-slate-700 transition hover:bg-sky-50 hover:text-sky-700"
                onClick={() => setMenuOpen(false)}
              >
                {item.label}
              </Link>
            ))}
          </div>
        </div>
      ) : null}
    </header>
  );
}
