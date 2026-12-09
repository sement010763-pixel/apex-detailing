import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Menu, Phone, X } from 'lucide-react';

const LINKS = [
  { href: '#services', label: 'Услуги' },
  { href: '#before-after', label: 'До / После' },
  { href: '#calculator', label: 'Калькулятор' },
  { href: '#process', label: 'Этапы' },
  { href: '#contacts', label: 'Контакты' },
];

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        scrolled || open
          ? 'border-b border-white/10 bg-zinc-950/80 backdrop-blur-xl'
          : 'bg-transparent'
      }`}
    >
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:h-20 lg:px-8">
        <a href="#top" className="flex items-center gap-2.5">
          <span className="flex h-9 w-9 items-center justify-center rounded-lg border border-amber-500/40 bg-amber-500/10">
            <span className="h-2.5 w-2.5 rotate-45 bg-amber-500" />
          </span>
          <span className="text-lg font-bold tracking-tight text-white">
            APEX <span className="text-amber-500">DETAILING</span>
          </span>
        </a>

        <nav className="hidden items-center gap-8 lg:flex">
          {LINKS.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className="text-sm font-medium text-zinc-300 transition-colors hover:text-amber-500"
            >
              {l.label}
            </a>
          ))}
        </nav>

        <div className="hidden items-center gap-5 lg:flex">
          <a
            href="tel:+74951234567"
            className="flex items-center gap-2 text-sm font-semibold text-zinc-200 transition-colors hover:text-amber-500"
          >
            <Phone className="h-4 w-4 text-amber-500" />
            +7 (495) 123-45-67
          </a>
          <GlowButton href="#calculator">Рассчитать стоимость</GlowButton>
        </div>

        <button
          onClick={() => setOpen((v) => !v)}
          className="flex h-10 w-10 items-center justify-center rounded-lg border border-white/10 bg-zinc-900/80 text-white lg:hidden"
          aria-label={open ? 'Закрыть меню' : 'Открыть меню'}
        >
          {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      <AnimatePresence>
        {open && (
          <>
            <motion.div
              className="fixed inset-0 top-16 z-40 bg-black/60 lg:hidden"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              onClick={() => setOpen(false)}
            />
            <motion.nav
              className="absolute inset-x-3 top-[68px] z-50 rounded-2xl border border-white/10 bg-zinc-950 p-4 shadow-2xl shadow-black/60 lg:hidden"
              initial={{ opacity: 0, y: -12, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -12, scale: 0.98 }}
              transition={{ duration: 0.22, ease: 'easeOut' }}
            >
              <div className="flex flex-col">
                {LINKS.map((l) => (
                  <a
                    key={l.href}
                    href={l.href}
                    onClick={() => setOpen(false)}
                    className="rounded-lg px-4 py-3 text-base font-medium text-zinc-200 transition-colors hover:bg-white/5 hover:text-amber-500"
                  >
                    {l.label}
                  </a>
                ))}
              </div>
              <div className="mt-3 border-t border-white/10 pt-4">
                <a
                  href="tel:+74951234567"
                  className="flex items-center justify-center gap-2 rounded-lg border border-white/10 bg-zinc-900 px-4 py-3 text-base font-semibold text-white"
                >
                  <Phone className="h-4 w-4 text-amber-500" />
                  +7 (495) 123-45-67
                </a>
                <a
                  href="#calculator"
                  onClick={() => setOpen(false)}
                  className="mt-2 flex items-center justify-center rounded-lg bg-amber-500 px-4 py-3 text-base font-semibold text-zinc-950 transition-colors hover:bg-amber-400"
                >
                  Рассчитать стоимость
                </a>
              </div>
            </motion.nav>
          </>
        )}
      </AnimatePresence>
    </header>
  );
}

export function GlowButton({
  href,
  children,
  onClick,
  className = '',
}: {
  href: string;
  children: React.ReactNode;
  onClick?: () => void;
  className?: string;
}) {
  return (
    <a
      href={href}
      onClick={onClick}
      className={`group relative inline-flex items-center justify-center overflow-hidden rounded-lg bg-amber-500 px-5 py-2.5 text-sm font-semibold text-zinc-950 shadow-[0_0_24px_rgba(245,158,11,0.25)] transition-all duration-300 hover:shadow-[0_0_36px_rgba(245,158,11,0.45)] active:scale-[0.97] ${className}`}
    >
      <span className="absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/40 to-transparent transition-transform duration-700 group-hover:translate-x-full" />
      <span className="relative">{children}</span>
    </a>
  );
}
