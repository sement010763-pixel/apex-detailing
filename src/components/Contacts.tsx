import { useState } from 'react';
import { motion } from 'framer-motion';
import { Check, Clock, Loader2, MapPin, Phone } from 'lucide-react';
import { Reveal, SectionHeading } from './Reveal';
import { submitBookingRequest } from '../lib/booking';

export default function Contacts() {
  const [form, setForm] = useState({ name: '', phone: '', car: '' });
  const [status, setStatus] = useState<'idle' | 'sending' | 'ok' | 'error'>('idle');

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.name.trim() || !form.phone.trim() || !form.car.trim()) return;
    setStatus('sending');
    try {
      await submitBookingRequest({
        name: form.name.trim(),
        phone: form.phone.trim(),
        car_model: form.car.trim(),
      });
      setStatus('ok');
    } catch {
      setStatus('error');
    }
  };

  const inputCls =
    'w-full rounded-lg border border-white/10 bg-zinc-950/80 px-4 py-3 text-sm text-white placeholder-zinc-500 outline-none transition-colors focus:border-amber-500/60';

  return (
    <section id="contacts" className="relative py-20 lg:py-28">
      <div className="pointer-events-none absolute left-1/2 bottom-0 h-[400px] w-[700px] -translate-x-1/2 rounded-full bg-amber-500/[0.06] blur-[130px]" />
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Контакты"
          title="Запишитесь на детейлинг"
          subtitle="Оставьте заявку — перезвоним в течение 30 минут, ответим на вопросы и подберём удобное время."
        />

        <div className="mt-12 grid gap-6 lg:grid-cols-2">
          <Reveal className="flex flex-col gap-4">
            <div className="grid gap-4 sm:grid-cols-2">
              <div className="rounded-2xl border border-white/10 bg-zinc-900/70 p-6 backdrop-blur-md">
                <Phone className="h-6 w-6 text-amber-500" />
                <div className="mt-4 text-xs uppercase tracking-wider text-zinc-500">Телефон</div>
                <a
                  href="tel:+74951234567"
                  className="mt-1 block text-lg font-bold text-white hover:text-amber-500"
                >
                  +7 (495) 123-45-67
                </a>
              </div>
              <div className="rounded-2xl border border-white/10 bg-zinc-900/70 p-6 backdrop-blur-md">
                <Clock className="h-6 w-6 text-amber-500" />
                <div className="mt-4 text-xs uppercase tracking-wider text-zinc-500">
                  График работы
                </div>
                <div className="mt-1 text-lg font-bold text-white">Ежедневно 9:00 — 21:00</div>
              </div>
            </div>
            <div className="flex-1 overflow-hidden rounded-2xl border border-white/10 bg-zinc-900/70 backdrop-blur-md">
              <div className="flex items-start gap-4 p-6">
                <MapPin className="h-6 w-6 shrink-0 text-amber-500" />
                <div>
                  <div className="text-xs uppercase tracking-wider text-zinc-500">Адрес студии</div>
                  <div className="mt-1 text-lg font-bold text-white">
                    Москва, Волгоградский проспект, 43к3
                  </div>
                  <p className="mt-2 text-sm text-zinc-400">
                    Свой бокс на 8 постов, камера хранения ключей, зона ожидания с кофе и Wi-Fi.
                    Бесплатная парковка на территории.
                  </p>
                </div>
              </div>
              <img
                src="https://images.pexels.com/photos/14615262/pexels-photo-14615262.jpeg?auto=compress&cs=tinysrgb&w=1000"
                alt="Мастер полирует автомобиль в студии"
                className="h-48 w-full object-cover sm:h-56"
                loading="lazy"
              />
            </div>
          </Reveal>

          <Reveal delay={0.15}>
            <div className="rounded-2xl border border-white/10 bg-zinc-900/70 p-6 backdrop-blur-md sm:p-8">
              {status === 'ok' ? (
                <motion.div
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="flex h-full min-h-[420px] flex-col items-center justify-center rounded-xl border border-emerald-500/30 bg-emerald-500/10 p-8 text-center"
                >
                  <span className="flex h-16 w-16 items-center justify-center rounded-full bg-emerald-500/20">
                    <Check className="h-8 w-8 text-emerald-400" />
                  </span>
                  <div className="mt-5 text-xl font-bold text-white">Заявка принята!</div>
                  <p className="mt-2 max-w-xs text-sm leading-relaxed text-zinc-400">
                    Спасибо, {form.name.trim() || 'друг'}! Мы перезвоним в течение 30 минут
                    в рабочее время студии и подтвердим запись.
                  </p>
                  <button
                    onClick={() => {
                      setStatus('idle');
                      setForm({ name: '', phone: '', car: '' });
                    }}
                    className="mt-6 rounded-lg border border-amber-500/40 px-5 py-2.5 text-sm font-semibold text-amber-500 transition-colors hover:bg-amber-500/10"
                  >
                    Отправить ещё одну заявку
                  </button>
                </motion.div>
              ) : (
                <form onSubmit={submit} className="space-y-4">
                  <div>
                    <label className="mb-1.5 block text-sm font-medium text-zinc-300">Имя</label>
                    <input
                      type="text"
                      required
                      placeholder="Как к вам обращаться"
                      value={form.name}
                      onChange={(e) => setForm({ ...form, name: e.target.value })}
                      className={inputCls}
                    />
                  </div>
                  <div>
                    <label className="mb-1.5 block text-sm font-medium text-zinc-300">Телефон</label>
                    <input
                      type="tel"
                      required
                      placeholder="+7 (___) ___-__-__"
                      value={form.phone}
                      onChange={(e) => setForm({ ...form, phone: e.target.value })}
                      className={inputCls}
                    />
                  </div>
                  <div>
                    <label className="mb-1.5 block text-sm font-medium text-zinc-300">
                      Марка и модель авто
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="Например: BMW X5, 2022"
                      value={form.car}
                      onChange={(e) => setForm({ ...form, car: e.target.value })}
                      className={inputCls}
                    />
                  </div>
                  {status === 'error' && (
                    <p className="text-xs text-red-400">
                      Не удалось отправить заявку. Попробуйте ещё раз или позвоните нам.
                    </p>
                  )}
                  <button
                    type="submit"
                    disabled={status === 'sending'}
                    className="group relative flex w-full items-center justify-center overflow-hidden rounded-lg bg-amber-500 px-6 py-3.5 text-sm font-bold text-zinc-950 shadow-[0_0_24px_rgba(245,158,11,0.25)] transition-all duration-300 hover:shadow-[0_0_36px_rgba(245,158,11,0.45)] active:scale-[0.97] disabled:opacity-50"
                  >
                    <span className="absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/40 to-transparent transition-transform duration-700 group-hover:translate-x-full" />
                    {status === 'sending' ? (
                      <Loader2 className="relative h-5 w-5 animate-spin" />
                    ) : (
                      <span className="relative">Записаться на детейлинг</span>
                    )}
                  </button>
                  <p className="text-center text-xs leading-relaxed text-zinc-500">
                    Нажимая кнопку, вы соглашаетесь с политикой обработки персональных данных
                  </p>
                </form>
              )}
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
