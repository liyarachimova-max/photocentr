import { useEffect, useState } from 'react';
import { Menu, X, Camera } from 'lucide-react';
import { site } from '@/lib/site';

const navLinks = [
  { href: '#services', label: 'Услуги' },
  { href: '#polygraphy', label: 'Полиграфия' },
  { href: '#delivery', label: 'Доставка' },
  { href: '#contacts', label: 'Контакты' },
];

export default function Header({ onOrder }: { onOrder: () => void }) {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 16);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [open]);

  const handleNav = (href: string) => {
    setOpen(false);
    const el = document.querySelector(href);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${
        scrolled
          ? 'bg-cream/90 backdrop-blur-xl border-b border-ink-100 shadow-soft'
          : 'bg-transparent'
      }`}
    >
      <div className="container-x flex h-18 items-center justify-between py-3.5">
        <a
          href="#top"
          onClick={(e) => {
            e.preventDefault();
            window.scrollTo({ top: 0, behavior: 'smooth' });
          }}
          className="flex items-center gap-2.5 group"
        >
          <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-royal-800 text-cream shadow-soft transition-transform duration-300 group-hover:scale-105">
            <Camera className="h-5 w-5" />
          </span>
          <span className="flex flex-col leading-tight">
            <span className="font-display text-lg font-semibold text-royal-900">
              {site.brand.name}
            </span>
            <span className="text-[11px] uppercase tracking-[0.18em] text-ink-400">
              {site.brand.tagline}
            </span>
          </span>
        </a>

        <nav className="hidden lg:flex items-center gap-8">
          {navLinks.map((link) => (
            <button
              key={link.href}
              onClick={() => handleNav(link.href)}
              className="relative text-sm font-medium text-ink-600 transition-colors hover:text-royal-700 after:absolute after:-bottom-1.5 after:left-0 after:h-px after:w-0 after:bg-gold-400 after:transition-all after:duration-300 hover:after:w-full"
            >
              {link.label}
            </button>
          ))}
        </nav>

        <div className="hidden lg:block">
          <button
            onClick={onOrder}
            className="rounded-full bg-royal-800 px-5 py-2.5 text-sm font-semibold text-cream shadow-soft transition-all duration-300 hover:bg-royal-900 hover:shadow-deep hover:-translate-y-0.5"
          >
            Оформить заказ
          </button>
        </div>

        <button
          className="lg:hidden flex h-10 w-10 items-center justify-center rounded-xl bg-cream/80 border border-ink-100 text-royal-800"
          onClick={() => setOpen((v) => !v)}
          aria-label="Меню"
        >
          {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {/* Mobile menu */}
      <div
        className={`lg:hidden overflow-hidden transition-[max-height,opacity] duration-400 ${
          open ? 'max-h-[80vh] opacity-100' : 'max-h-0 opacity-0'
        }`}
      >
        <nav className="container-x flex flex-col gap-1 pb-6 pt-2">
          {navLinks.map((link) => (
            <button
              key={link.href}
              onClick={() => handleNav(link.href)}
              className="rounded-xl px-4 py-3 text-left text-base font-medium text-ink-700 transition-colors hover:bg-royal-50 hover:text-royal-800"
            >
              {link.label}
            </button>
          ))}
          <button
            onClick={() => {
              setOpen(false);
              onOrder();
            }}
            className="mt-3 rounded-full bg-royal-800 px-5 py-3 text-center text-base font-semibold text-cream shadow-soft"
          >
            Оформить заказ
          </button>
        </nav>
      </div>
    </header>
  );
}
