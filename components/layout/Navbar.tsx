'use client';

import { useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useScrolledNav } from '@/hooks/useScrolledNav';
import { NAV_LINKS } from '@/lib/constants';

export function Navbar() {
  const scrolled = useScrolledNav();
  const [menuOpen, setMenuOpen] = useState(false);
  const pathname = usePathname();

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 flex items-center justify-between transition-all duration-400 border-b border-border ${
        scrolled
          ? 'py-3 px-6 md:px-12 bg-bg-primary/95 backdrop-blur-xl'
          : 'py-5 px-6 md:px-12 bg-bg-primary/80 backdrop-blur-xl'
      }`}
    >
      <Link href="/" className="font-serif text-2xl text-text-primary no-underline">
        Nexora<span className="text-accent">.</span>
      </Link>

      {/* Desktop links */}
      <ul className="hidden md:flex items-center gap-10 list-none">
        {NAV_LINKS.map((link) => (
          <li key={link.href}>
            <Link
              href={link.href}
              className={`no-underline text-[0.85rem] font-medium tracking-wider uppercase transition-colors duration-300 relative after:content-[''] after:absolute after:bottom-[-4px] after:left-0 after:w-0 after:h-px after:bg-accent after:transition-all after:duration-300 hover:after:w-full ${
                pathname === link.href
                  ? 'text-accent after:w-full'
                  : 'text-text-secondary hover:text-text-primary'
              }`}
            >
              {link.label}
            </Link>
          </li>
        ))}
        <li>
          <Link
            href="/contact"
            className="px-6 py-2.5 border border-accent text-accent text-[0.8rem] font-medium tracking-wider uppercase no-underline transition-all duration-300 hover:bg-accent hover:text-bg-primary"
          >
            Book a Call
          </Link>
        </li>
      </ul>

      {/* Mobile toggle */}
      <button
        className="flex md:hidden flex-col gap-[5px] bg-transparent border-none p-1 cursor-pointer"
        onClick={() => setMenuOpen(!menuOpen)}
        aria-label="Toggle menu"
      >
        <span className={`block w-6 h-[1.5px] bg-text-primary transition-all duration-300 ${menuOpen ? 'rotate-45 translate-y-[6.5px]' : ''}`} />
        <span className={`block w-6 h-[1.5px] bg-text-primary transition-all duration-300 ${menuOpen ? 'opacity-0' : ''}`} />
        <span className={`block w-6 h-[1.5px] bg-text-primary transition-all duration-300 ${menuOpen ? '-rotate-45 -translate-y-[6.5px]' : ''}`} />
      </button>

      {/* Mobile menu */}
      {menuOpen && (
        <ul className="absolute top-full left-0 right-0 flex flex-col gap-6 list-none bg-bg-primary/98 backdrop-blur-xl p-8 border-b border-border md:hidden">
          {NAV_LINKS.map((link) => (
            <li key={link.href}>
              <Link
                href={link.href}
                onClick={() => setMenuOpen(false)}
                className={`no-underline text-[0.85rem] font-medium tracking-wider uppercase transition-colors duration-300 ${
                  pathname === link.href ? 'text-accent' : 'text-text-secondary hover:text-text-primary'
                }`}
              >
                {link.label}
              </Link>
            </li>
          ))}
          <li>
            <Link
              href="/contact"
              onClick={() => setMenuOpen(false)}
              className="inline-block px-6 py-2.5 border border-accent text-accent text-[0.8rem] font-medium tracking-wider uppercase no-underline transition-all duration-300 hover:bg-accent hover:text-bg-primary"
            >
              Book a Call
            </Link>
          </li>
        </ul>
      )}
    </nav>
  );
}
