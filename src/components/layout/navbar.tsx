'use client';

import { useState } from 'react';
import Image from 'next/image';
import { Menu, X } from 'lucide-react';
import { Link, usePathname, type AppLocale } from '@/i18n/routing';
import { LanguageSwitcher } from './language-switcher';

export interface NavbarLink {
  href: string;
  label: string;
}

interface NavbarProps {
  locale: AppLocale;
  links: NavbarLink[];
  ctaLabel: string;
  openMenuLabel: string;
  closeMenuLabel: string;
}

export function Navbar({
  locale,
  links,
  ctaLabel,
  openMenuLabel,
  closeMenuLabel,
}: NavbarProps) {
  const [menuOpen, setMenuOpen] = useState(false);
  const pathname = usePathname();

  return (
    <header className="sticky top-0 z-40 border-b border-neutral-200/80 bg-white/95 backdrop-blur supports-[backdrop-filter]:bg-white/85">
      <nav
        className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3 sm:px-6 lg:px-8"
        aria-label="Main navigation"
      >
        {/* Brand */}
        <Link
          href="/"
          className="flex items-center gap-2.5 focus:outline-none focus-visible:ring-2 focus-visible:ring-yellow-500 rounded-md"
          onClick={() => setMenuOpen(false)}
        >
          <Image
            src="/images/brand/logo.webp"
            alt="RENOVA"
            width={48}
            height={48}
            priority
            className="h-11 w-11 md:h-12 md:w-12 object-contain"
          />
          <span className="text-lg font-extrabold tracking-tight text-neutral-950">
            RENOVA
          </span>
        </Link>

        {/* Desktop Links */}
        <div className="hidden lg:flex items-center gap-1">
          {links.map((link) => {
            const isActive =
              pathname === link.href || pathname.startsWith(`${link.href}/`);
            return (
              <Link
                key={link.href}
                href={link.href}
                className={`rounded-md px-3 py-2 text-sm font-medium transition-colors ${
                  isActive
                    ? 'bg-yellow-50 text-neutral-950 font-semibold ring-1 ring-yellow-400/60'
                    : 'text-neutral-700 hover:bg-neutral-100 hover:text-neutral-950'
                }`}
              >
                {link.label}
              </Link>
            );
          })}
        </div>

        {/* Desktop Actions */}
        <div className="hidden lg:flex items-center gap-3">
          <LanguageSwitcher currentLocale={locale} />
          <Link
            href="/contacto"
            className="rounded-lg bg-yellow-500 px-4 py-2 text-sm font-semibold text-neutral-950 shadow-sm transition-colors hover:bg-yellow-400 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-yellow-500 focus-visible:ring-offset-2"
          >
            {ctaLabel}
          </Link>
        </div>

        {/* Mobile Actions */}
        <div className="flex items-center gap-2 lg:hidden">
          <LanguageSwitcher
            currentLocale={locale}
            onSelect={() => setMenuOpen(false)}
          />
          <button
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-expanded={menuOpen}
            aria-label={menuOpen ? closeMenuLabel : openMenuLabel}
            className="inline-flex items-center justify-center rounded-lg p-2 text-neutral-800 hover:bg-neutral-100 focus:outline-none focus-visible:ring-2 focus-visible:ring-yellow-500"
          >
            {menuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>
      </nav>

      {/* Mobile Dropdown (pure CSS transition) */}
      <div
        className={`lg:hidden overflow-hidden border-t border-neutral-200 bg-white transition-all duration-200 ease-out ${
          menuOpen ? 'max-h-[420px] opacity-100' : 'max-h-0 opacity-0 border-t-0'
        }`}
      >
        <div className="flex flex-col space-y-1 px-4 py-4">
          {links.map((link) => {
            const isActive =
              pathname === link.href || pathname.startsWith(`${link.href}/`);
            return (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setMenuOpen(false)}
                className={`rounded-lg px-3 py-2.5 text-base font-medium transition-colors ${
                  isActive
                    ? 'bg-yellow-50 text-neutral-950 font-semibold'
                    : 'text-neutral-700 hover:bg-neutral-100 hover:text-neutral-950'
                }`}
              >
                {link.label}
              </Link>
            );
          })}
          <Link
            href="/contacto"
            onClick={() => setMenuOpen(false)}
            className="mt-2 inline-flex justify-center rounded-lg bg-yellow-500 px-4 py-2.5 text-sm font-semibold text-neutral-950 hover:bg-yellow-400"
          >
            {ctaLabel}
          </Link>
        </div>
      </div>
    </header>
  );
}
