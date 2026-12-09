import { Reveal, SectionHeading } from './Reveal';

const WORKS = [
  {
    src: 'https://images.pexels.com/photos/27968210/pexels-photo-27968210.jpeg?auto=compress&cs=tinysrgb&w=900',
    title: 'Полная оклейка PPF',
    sub: 'Спорткар · пленка XPEL',
    span: 'sm:col-span-2 sm:row-span-2',
    h: 'h-72 sm:h-full sm:min-h-[480px]',
  },
  {
    src: 'https://images.pexels.com/photos/6873190/pexels-photo-6873190.jpeg?auto=compress&cs=tinysrgb&w=900',
    title: 'Полировка оптики',
    sub: 'Восстановление прозрачности фар',
    span: '',
    h: 'h-56 sm:h-60',
  },
  {
    src: 'https://images.pexels.com/photos/14615261/pexels-photo-14615261.jpeg?auto=compress&cs=tinysrgb&w=900',
    title: 'Абразивная полировка',
    sub: 'Удаление рисок, 2 этапа',
    span: '',
    h: 'h-56 sm:h-60',
  },
  {
    src: 'https://images.pexels.com/photos/6872573/pexels-photo-6872573.jpeg?auto=compress&cs=tinysrgb&w=900',
    title: 'Детейлинг-мойка',
    sub: 'Многоступенчатая подготовка',
    span: 'sm:col-span-2',
    h: 'h-56 sm:h-64',
  },
];

export default function Works() {
  return (
    <section id="works" className="relative py-20 lg:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Портфолио"
          title="Работы студии"
          subtitle="Каждый проект — это ручная работа мастеров с многолетним опытом и вниманием к каждой детали."
        />

        <div className="mt-12 grid auto-rows-min gap-4 sm:grid-cols-3">
          {WORKS.map((w, i) => (
            <Reveal key={w.src} delay={i * 0.1} className={w.span}>
              <div className="group relative overflow-hidden rounded-2xl border border-white/10">
                <img
                  src={w.src}
                  alt={w.title}
                  loading="lazy"
                  className={`w-full object-cover transition-transform duration-700 group-hover:scale-105 ${w.h}`}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-zinc-950/90 via-transparent to-transparent" />
                <div className="absolute bottom-0 left-0 right-0 p-5">
                  <div className="text-base font-bold text-white">{w.title}</div>
                  <div className="mt-0.5 text-sm text-zinc-400">{w.sub}</div>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
