import { useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { CalendarCheck, Car, Check, Clock, Loader2 } from 'lucide-react';
import { Reveal, SectionHeading } from './Reveal';
import { submitBookingRequest } from '../lib/booking';
import { CAR_CLASSES, CAR_CLASS_LABELS, SERVICES } from '../lib/pricing';

const fmt = (n: number) => n.toLocaleString('ru-RU');

interface ClassIconProps {
  name: string;
  className?: string;
}

function ClassIcon({ name, className }: ClassIconProps) {
  const strokes: Record<string, string> = {
    sedan: 'M3 15h18M4 15l2-5h4l3-3h4l3 3v5M7 15a2 2 0 1 0 4 0m2 0a2 2 0 1 0 4 0',
    business: 'M2 15h20M4 15l3-6h6l4 3 3 1v2M8 15a2 2 0 1 0 4 0m2 0a2 2 0 1 0 4 0',
    crossover: 'M2 15h20M4 15l2-5h6l4 2 4 2v1M8 15a2 2 0 1 0 4 0m2 0a2 2 0 1 0 4 0',
    suv: 'M2 15h20M3 15V9h5l3-3h6l3 4v5M7 15a2 2 0 1 0 4 0m2 0a2 2 0 1 0 4 0',
    sport: 'M2 16h20M3 16l4-4h8l5 3v1M9 16a2 2 0 1 0 4 0m2 0a2 2 0 1 0 4 0',
  };
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className={className}>
      <path strokeLinecap="round" strokeLinejoin="round" d={strokes[name] ?? strokes.sedan} />
    </svg>
  );
}

export default function Calculator() {
  const [carClass, setCarClass] = useState('business');
  const [selected, setSelected] = useState<string[]>(['polish-ceramic']);
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [carModel, setCarModel] = useState('');
  const [status, setStatus] = useState<'idle' | 'sending' | 'ok' | 'error'>('idle');

  const { total, days } = useMemo(() => {
    let price = 0;
    let workDays = 0;
    for (const s of SERVICES) {
      if (selected.includes(s.id)) {
        price += s.price[carClass] ?? 0;
        workDays += s.days;
      }
    }
    return { total: price, days: workDays };
  }, [carClass, selected]);

  const toggle = (id: string) =>
    setSelected((prev) => (prev.includes(id) ? prev.filter((s) => s !== id) : [...prev, id]));

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !phone.trim() || !carModel.trim() || total === 0) return;
    setStatus('sending');
    const labels = SERVICES.filter((s) => selected.includes(s.id)).map((s) => s.label);
    try {
      await submitBookingRequest({
        name: name.trim(),
        phone: phone.trim(),
        car_model: carModel.trim(),
        car_class: CAR_CLASS_LABELS[carClass] ?? carClass,
        services: labels,
        total_price: total,
        work_days: `${days} ${days === 1 ? 'день' : 'дней'}`,
      });
      setStatus('ok');
    } catch {
      setStatus('error');
    }
  };

  return (
    <section id="calculator" className="relative py-20 lg:py-28">
      <div className="pointer-events-none absolute right-[-200px] top-0 h-[420px] w-[420px] rounded-full bg-cyan-500/[0.05] blur-[130px]" />
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Калькулятор"
          title="Рассчитайте стоимость за минуту"
          subtitle="Выберите класс автомобиля и нужные услуги — стоимость и сроки пересчитаются автоматически."
        />

        <Reveal delay={0.1} className="mt-12">
          <div className="grid gap-6 lg:grid-cols-[1fr_380px]">
            {/* Left: selections */}
            <div className="space-y-8 rounded-2xl border border-white/10 bg-zinc-900/70 p-6 backdrop-blur-md sm:p-8">
              <div>
                <div className="flex items-center gap-2.5">
                  <Car className="h-5 w-5 text-amber-500" />
                  <h3 className="text-base font-bold uppercase tracking-wider text-white">
                    1. Класс автомобиля
                  </h3>
                </div>
                <div className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5">
                  {CAR_CLASSES.map((c) => (
                    <button
                      key={c.id}
                      onClick={() => setCarClass(c.id)}
                      className={`rounded-xl border p-4 text-left transition-all duration-300 active:scale-[0.97] ${
                        carClass === c.id
                          ? 'border-amber-500 bg-amber-500/10 shadow-[0_0_24px_rgba(245,158,11,0.15)]'
                          : 'border-white/10 bg-zinc-950/60 hover:border-white/25'
                      }`}
                    >
                      <ClassIcon
                        name={c.icon}
                        className={`h-8 w-8 ${carClass === c.id ? 'text-amber-500' : 'text-zinc-400'}`}
                      />
                      <div className="mt-2.5 text-sm font-semibold text-white">{c.label}</div>
                      <div className="mt-0.5 text-[11px] leading-tight text-zinc-500">{c.hint}</div>
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <div className="flex items-center gap-2.5">
                  <Check className="h-5 w-5 text-amber-500" />
                  <h3 className="text-base font-bold uppercase tracking-wider text-white">
                    2. Услуги
                  </h3>
                </div>
                <div className="mt-4 space-y-3">
                  {SERVICES.map((s) => {
                    const checked = selected.includes(s.id);
                    return (
                      <label
                        key={s.id}
                        className={`flex cursor-pointer items-center justify-between gap-4 rounded-xl border p-4 transition-all duration-300 ${
                          checked
                            ? 'border-amber-500/60 bg-amber-500/[0.07]'
                            : 'border-white/10 bg-zinc-950/60 hover:border-white/25'
                        }`}
                      >
                        <div className="flex items-center gap-3.5">
                          <span
                            className={`flex h-5 w-5 shrink-0 items-center justify-center rounded-md border transition-colors ${
                              checked ? 'border-amber-500 bg-amber-500' : 'border-zinc-600'
                            }`}
                          >
                            {checked && <Check className="h-3.5 w-3.5 text-zinc-950" />}
                          </span>
                          <span>
                            <span className="block text-sm font-semibold text-white">{s.label}</span>
                            <span className="block text-xs text-zinc-500">{s.desc}</span>
                          </span>
                        </div>
                        <span className="whitespace-nowrap text-sm font-bold text-zinc-300">
                          от {fmt(s.price[carClass] ?? 0)} ₽
                        </span>
                        <input
                          type="checkbox"
                          className="hidden"
                          checked={checked}
                          onChange={() => toggle(s.id)}
                        />
                      </label>
                    );
                  })}
                </div>
              </div>
            </div>

            {/* Right: summary + form */}
            <div className="h-fit rounded-2xl border border-white/10 bg-zinc-900/70 p-6 backdrop-blur-md sm:p-8 lg:sticky lg:top-24">
              <div className="flex items-baseline justify-between">
                <span className="text-sm font-medium text-zinc-400">Итого</span>
                <AnimatePresence mode="popLayout">
                  <motion.span
                    key={total}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    transition={{ duration: 0.25 }}
                    className="text-4xl font-extrabold tracking-tight text-white"
                  >
                    {fmt(total)} <span className="text-amber-500">₽</span>
                  </motion.span>
                </AnimatePresence>
              </div>
              <div className="mt-3 flex items-center gap-2 text-sm text-zinc-400">
                <Clock className="h-4 w-4 text-amber-500" />
                Ориентировочно:
                <span className="font-semibold text-white">
                  {days === 0 ? '—' : `${days} ${days === 1 ? 'день' : days < 5 ? 'дня' : 'дней'}`}
                </span>
              </div>

              {status === 'ok' ? (
                <motion.div
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="mt-6 rounded-xl border border-emerald-500/30 bg-emerald-500/10 p-5 text-center"
                >
                  <Check className="mx-auto h-8 w-8 text-emerald-400" />
                  <div className="mt-3 text-base font-bold text-white">Заявка отправлена!</div>
                  <div className="mt-1 text-sm text-zinc-400">
                    Мы перезвоним в течение 30 минут в рабочее время.
                  </div>
                  <button
                    onClick={() => setStatus('idle')}
                    className="mt-4 text-sm font-medium text-amber-500 hover:text-amber-400"
                  >
                    Отправить ещё одну
                  </button>
                </motion.div>
              ) : (
                <form onSubmit={submit} className="mt-6 space-y-3">
                  <input
                    type="text"
                    required
                    placeholder="Ваше имя"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className="w-full rounded-lg border border-white/10 bg-zinc-950/80 px-4 py-3 text-sm text-white placeholder-zinc-500 outline-none transition-colors focus:border-amber-500/60"
                  />
                  <input
                    type="tel"
                    required
                    placeholder="+7 (___) ___-__-__"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    className="w-full rounded-lg border border-white/10 bg-zinc-950/80 px-4 py-3 text-sm text-white placeholder-zinc-500 outline-none transition-colors focus:border-amber-500/60"
                  />
                  <input
                    type="text"
                    required
                    placeholder="Марка и модель авто"
                    value={carModel}
                    onChange={(e) => setCarModel(e.target.value)}
                    className="w-full rounded-lg border border-white/10 bg-zinc-950/80 px-4 py-3 text-sm text-white placeholder-zinc-500 outline-none transition-colors focus:border-amber-500/60"
                  />
                  {status === 'error' && (
                    <p className="text-xs text-red-400">
                      Не удалось отправить заявку. Попробуйте ещё раз или позвоните нам.
                    </p>
                  )}
                  <button
                    type="submit"
                    disabled={status === 'sending' || total === 0}
                    className="group relative flex w-full items-center justify-center overflow-hidden rounded-lg bg-amber-500 px-6 py-3.5 text-sm font-bold text-zinc-950 shadow-[0_0_24px_rgba(245,158,11,0.25)] transition-all duration-300 hover:shadow-[0_0_36px_rgba(245,158,11,0.45)] active:scale-[0.97] disabled:cursor-not-allowed disabled:opacity-40"
                  >
                    <span className="absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/40 to-transparent transition-transform duration-700 group-hover:translate-x-full" />
                    {status === 'sending' ? (
                      <Loader2 className="relative h-5 w-5 animate-spin" />
                    ) : (
                      <span className="relative flex items-center gap-2">
                        <CalendarCheck className="h-4 w-4" />
                        Записаться
                      </span>
                    )}
                  </button>
                  <p className="text-center text-xs text-zinc-500">
                    Расчёт предварительный — финальная смета после осмотра авто
                  </p>
                </form>
              )}
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
