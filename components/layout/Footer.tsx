import Link from 'next/link';
import { FOOTER_LINKS } from '@/lib/constants';

export function Footer() {
  return (
    <footer className="py-8 px-6 md:px-12 border-t border-border bg-bg-primary">
      <div className="max-w-[1200px] mx-auto flex flex-col md:flex-row justify-between items-center gap-6">
        <Link href="/" className="font-serif text-xl text-text-primary no-underline">
          Nexora<span className="text-accent">.</span>
        </Link>
        <ul className="flex flex-wrap justify-center gap-8 list-none">
          {FOOTER_LINKS.map((link) => (
            <li key={link.href}>
              <Link
                href={link.href}
                className="text-text-muted no-underline text-[0.8rem] tracking-wider uppercase transition-colors duration-300 hover:text-accent"
              >
                {link.label}
              </Link>
            </li>
          ))}
        </ul>
        <span className="text-[0.8rem] text-text-muted">&copy; 2026 Nexora Consulting</span>
      </div>
    </footer>
  );
}
