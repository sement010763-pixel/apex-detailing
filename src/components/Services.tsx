import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Check, Clock } from 'lucide-react';
import { Reveal, SectionHeading } from './Reveal';

interface ServiceItem {
  name: string;
  items: string[];
  time: string;
  price: number;
}

interface Category {
  id: string;
  label: string;
  services: ServiceItem[];
}

const CATEGORIES: Category[] = [
  {
    id: 'ppf',
    label: 'Защита пленкой (PPF)',
    services: [
      {
        name: 'Оклейка зон риска',
        items: ['Капот и передний бампер', 'Крылья, зеркала, ручки', 'Пленка XPEL Ultimate Plus', 'Порожки и кромки дверей'],
        time: '2 дня',
        price: 45000,
      },
      {
        name: 'Полная оклейка кузова',
        items: ['Все кузовные поверхности', 'Пленка XPEL / SunTek', 'Подгибание кромок', 'Гарантия до 5 лет'],
        time: '5 дней',
        price: 180000,
      },
      {
        name: 'Защита фар и фонарей',
        items: ['Поликарбонатная пленка', 'Защита от сколов и пескоструя', 'Невидима после оклейки'],
        time: '1 день',
        price: 12000,
      },
    ],
  },
  {
    id: 'polish',
    label: 'Полировка и керамика',
    services: [
      {
        name: 'Восстановительная полировка',
        items: ['Удаление рисок и голограмм', 'Замер толщины ЛКП', 'Абразивная и финишная полировка'],
        time: '1–2 дня',
        price: 35000,
      },
      {
        name: 'Керамическое покрытие 3 слоя',
        items: ['Многоразовая полировка', 'Кварцевое покрытие Koch Chemie', 'Гидрофобный эффект', 'Гарантия до 3 лет'],
        time: '3 дня',
        price: 60000,
      },
      {
        name: 'Полировка стекол',
        items: ['Удаление водного камня', 'Устранение царапин дворников'],
        time: '1 день',
        price: 9000,
      },
    ],
  },
  {
    id: 'interior',
    label: 'Детейлинг салона',
    services: [
      {
        name: 'Глубокая химчистка салона',
        items: ['Кожа, ткань, алькантара', 'Чистка паром и экстрактором', 'Кондиционирование кожи', 'Сушка турбиной'],
        time: '2 дня',
        price: 22000,
      },
      {
        name: 'Керамика для кожи и пластика',
        items: ['Защитный слой для кожи', 'Антивозрастной эффект', 'Матовый финиш пластика'],
        time: '1 день',
        price: 14000,
      },
      {
        name: 'Озонирование салона',
        items: ['Удаление запахов', 'Антибактериальная обработка'],
        time: 'несколько часов',
        price: 7000,
      },
    ],
  },
  {
    id: 'complex',
    label: 'Комплекс',
    services: [
      {
        name: 'Подготовка к продаже',
        items: ['Полировка кузова', 'Химчистка салона', 'Чистка дисков и арок', 'Предпродажная подготовка'],
        time: '3 дня',
        price: 55000,
      },
      {
        name: 'Полный детейлинг «Под ключ»',
        items: ['Полная оклейка PPF', 'Керамика стекол и дисков', 'Химчистка салона', 'Гарантия до 5 лет'],
        time: '7 дней',
        price: 260000,
      },
      {
        name: 'Новый автомобиль — защита',
        items: ['Оклейка зон риска', 'Керамика 3 слоя', 'Антидождь', 'Комплект ковриков в подарок'],
        time: '4 дня',
        price: 95000,
      },
    ],
  },
];

const fmt = (n: number) => n.toLocaleString('ru-RU');

export default function Services() {
  const [tab, setTab] = useState(CATEGORIES[0].id);
  const active = CATEGORIES.find((c) => c.id === tab)!;

  return (
    <section id="services" className="relative py-20 lg:py-28">
      <div className="pointer-events-none absolute left-[-200px] top-1/4 h-[400px] w-[400px] rounded-full bg-amber-500/[0.05] blur-[120px]" />
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Услуги"
          title="Каталог работ студии"
          subtitle="Фиксированные цены на типовые работы, прозрачная смета перед началом и гарантия на каждое покрытие."
        />

        <Reveal delay={0.1} className="mt-10">
          <div className="flex justify-center">
            <div className="flex max-w-full gap-1 overflow-x-auto rounded-xl border border-white/10 bg-zinc-900/70 p-1.5 backdrop-blur-md">
              {CATEGORIES.map((c) => (
                <button
                  key={c.id}
                  onClick={() => setTab(c.id)}
                  className={`relative whitespace-nowrap rounded-lg px-4 py-2.5 text-sm font-medium transition-colors sm:px-5 ${
                    tab === c.id ? 'text-zinc-950' : 'text-zinc-400 hover:text-white'
                  }`}
                >
                  {tab === c.id && (
                    <motion.span
                      layoutId="services-tab"
                      className="absolute inset-0 rounded-lg bg-amber-500"
                      transition={{ type: 'spring', stiffness: 400, damping: 32 }}
                    />
                  )}
                  <span className="relative">{c.label}</span>
                </button>
              ))}
            </div>
          </div>
        </Reveal>

        <AnimatePresence mode="wait">
          <motion.div
            key={tab}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.35, ease: 'easeOut' }}
            className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3"
          >
            {active.services.map((s, i) => (
              <motion.div
                key={s.name}
                initial={{ opacity: 0, y: 24 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.45, delay: i * 0.08, ease: 'easeOut' }}
                className="group flex flex-col rounded-2xl border border-white/10 bg-zinc-900/70 p-6 backdrop-blur-md transition-all duration-300 hover:-translate-y-1 hover:border-amber-500/40 hover:shadow-[0_16px_40px_rgba(245,158,11,0.12)]"
              >
                <h3 className="text-lg font-bold tracking-tight text-white">{s.name}</h3>
                <ul className="mt-4 flex-1 space-y-2.5">
                  {s.items.map((item) => (
                    <li key={item} className="flex items-start gap-2.5 text-sm text-zinc-400">
                      <Check className="mt-0.5 h-4 w-4 shrink-0 text-amber-500" />
                      {item}
                    </li>
                  ))}
                </ul>
                <div className="mt-5 flex items-center gap-2 border-t border-white/10 pt-4 text-xs text-zinc-500">
                  <Clock className="h-4 w-4 text-amber-500/70" />
                  Срок: <span className="font-medium text-zinc-300">{s.time}</span>
                </div>
                <div className="mt-2 text-2xl font-extrabold tracking-tight text-white">
                  от {fmt(s.price)} <span className="text-amber-500">₽</span>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
}
