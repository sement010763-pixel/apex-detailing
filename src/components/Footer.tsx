import { Phone } from 'lucide-react';

const LINKS = [
  { href: '#services', label: 'Услуги' },
  { href: '#before-after', label: 'До / После' },
  { href: '#calculator', label: 'Калькулятор' },
  { href: '#process', label: 'Этапы' },
  { href: '#contacts', label: 'Контакты' },
];

export default function Footer() {
  return (
    <footer className="border-t border-white/10 bg-zinc-950">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="flex flex-col items-center justify-between gap-8 md:flex-row md:items-start">
          <div className="text-center md:text-left">
            <div className="flex items-center justify-center gap-2.5 md:justify-start">
              <span className="flex h-9 w-9 items-center justify-center rounded-lg border border-amber-500/40 bg-amber-500/10">
                <span className="h-2.5 w-2.5 rotate-45 bg-amber-500" />
              </span>
              <span className="text-lg font-bold tracking-tight text-white">
                APEX <span className="text-amber-500">DETAILING</span>
              </span>
            </div>
            <p className="mt-3 max-w-xs text-sm leading-relaxed text-zinc-500">
              Студия премиального детейлинга и защиты кузова. Работаем с 2016 года,
              более 1 200 защищённых автомобилей.
            </p>
          </div>

          <nav className="flex flex-wrap justify-center gap-x-6 gap-y-2">
            {LINKS.map((l) => (
              <a
                key={l.href}
                href={l.href}
                className="text-sm text-zinc-400 transition-colors hover:text-amber-500"
              >
                {l.label}
              </a>
            ))}
          </nav>

          <div className="text-center md:text-right">
            <a
              href="tel:+74951234567"
              className="flex items-center justify-center gap-2 text-base font-bold text-white transition-colors hover:text-amber-500 md:justify-end"
            >
              <Phone className="h-4 w-4 text-amber-500" />
              +7 (495) 123-45-67
            </a>
            <p className="mt-2 text-sm text-zinc-500">Москва, Волгоградский проспект, 43к3</p>
            <p className="mt-1 text-sm text-zinc-500">Ежедневно 9:00 — 21:00</p>
          </div>
        </div>

        <div className="mt-10 border-t border-white/10 pt-6 text-center text-xs text-zinc-600">
          © {new Date().getFullYear()} APEX DETAILING. Все права защищены.
        </div>
      </div>
    </footer>
  );
}
