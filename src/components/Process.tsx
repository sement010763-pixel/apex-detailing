import { FileCheck, KeyRound, Sparkles, ShieldCheck } from 'lucide-react';
import { Reveal, SectionHeading } from './Reveal';

const STEPS = [
  {
    num: '01',
    icon: FileCheck,
    title: 'Заявка и консультация',
    text: 'Обсуждаем задачи, подбираем материалы и фиксируем точную стоимость в договоре.',
  },
  {
    num: '02',
    icon: KeyRound,
    title: 'Приёмка и диагностика',
    text: 'Осматриваем авто при вас, замеряем толщину ЛКП и фотографируем состояние.',
  },
  {
    num: '03',
    icon: Sparkles,
    title: 'Выполнение работ',
    text: 'Работаем в чистой камере с профессиональным оборудованием Koch Chemie и XPEL.',
  },
  {
    num: '04',
    icon: ShieldCheck,
    title: 'Сдача и гарантия',
    text: 'Показываем результат, выдаём договор с гарантией до 5 лет и памятку по уходу.',
  },
];

const GUARANTEES = [
  'Гарантия до 5 лет по договору',
  'Предоплата не требуется',
  'Подменный авто на время работ',
];

export default function Process() {
  return (
    <section id="process" className="relative py-20 lg:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Как мы работаем"
          title="Этапы работы и гарантии"
          subtitle="Прозрачный процесс от первой заявки до передачи авто с гарантийным договором на руки."
        />

        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {STEPS.map((s, i) => (
            <Reveal key={s.num} delay={i * 0.12}>
              <div className="group relative h-full overflow-hidden rounded-2xl border border-white/10 bg-zinc-900/70 p-6 backdrop-blur-md transition-all duration-300 hover:-translate-y-1 hover:border-amber-500/40">
                <span className="pointer-events-none absolute -right-2 -top-4 text-6xl font-extrabold text-white/[0.05] transition-colors group-hover:text-amber-500/10">
                  {s.num}
                </span>
                <span className="text-xs font-bold tracking-[0.25em] text-amber-500">{s.num}</span>
                <s.icon className="mt-5 h-8 w-8 text-amber-500" />
                <h3 className="mt-4 text-base font-bold tracking-tight text-white">{s.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-zinc-400">{s.text}</p>
              </div>
            </Reveal>
          ))}
        </div>

        <Reveal delay={0.2} className="mt-8">
          <div className="flex flex-col items-center justify-center gap-4 rounded-2xl border border-amber-500/20 bg-amber-500/[0.05] px-6 py-6 sm:flex-row sm:gap-10">
            {GUARANTEES.map((g) => (
              <div key={g} className="flex items-center gap-2.5 text-sm font-semibold text-zinc-200">
                <ShieldCheck className="h-5 w-5 shrink-0 text-amber-500" />
                {g}
              </div>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
