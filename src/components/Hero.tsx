import { motion } from 'framer-motion';
import { ShieldCheck, Sparkles, Star } from 'lucide-react';
import { GlowButton } from './Header';

const HERO_IMG =
  'https://images.pexels.com/photos/29566864/pexels-photo-29566864.jpeg?auto=compress&cs=tinysrgb&w=1600';

const BADGES = [
  { icon: Star, title: '1 200+', sub: 'авто защищено' },
  { icon: ShieldCheck, title: 'XPEL / Koch Chemie', sub: 'премиальные материалы' },
  { icon: Sparkles, title: 'До 5 лет', sub: 'гарантия по договору' },
];

export default function Hero() {
  return (
    <section id="top" className="relative overflow-hidden pt-28 lg:pt-36">
      {/* studio light glow */}
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute left-1/2 top-[-320px] h-[640px] w-[900px] -translate-x-1/2 rounded-full bg-amber-500/10 blur-[140px]" />
        <div className="absolute right-[-200px] top-1/3 h-[420px] w-[420px] rounded-full bg-cyan-500/[0.06] blur-[120px]" />
        <div
          className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.025)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.025)_1px,transparent_1px)] bg-[size:72px_72px]"
          style={{ maskImage: 'radial-gradient(ellipse 80% 60% at 50% 0%, black, transparent)' }}
        />
      </div>

      <div className="relative mx-auto max-w-7xl px-4 pb-16 sm:px-6 lg:px-8 lg:pb-24">
        <div className="mx-auto max-w-4xl text-center">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: 'easeOut' }}
          >
            <span className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-zinc-900/70 px-4 py-1.5 text-xs font-medium uppercase tracking-[0.18em] text-zinc-300 backdrop-blur-md">
              <span className="h-1.5 w-1.5 rounded-full bg-amber-500" />
              Студия детейлинга премиум-класса
            </span>
          </motion.div>

          <motion.h1
            className="mt-6 text-4xl font-extrabold leading-[1.08] tracking-tight text-white sm:text-5xl lg:text-7xl"
            initial={{ opacity: 0, y: 28 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.1, ease: 'easeOut' }}
          >
            Премиальный детейлинг
            <br />
            и защита кузова <span className="text-amber-500">с гарантией до 5 лет</span>
          </motion.h1>

          <motion.p
            className="mx-auto mt-6 max-w-2xl text-base leading-relaxed text-zinc-400 sm:text-lg"
            initial={{ opacity: 0, y: 28 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2, ease: 'easeOut' }}
          >
            Оклейка полиуретановой пленкой, керамические покрытия и химчистка салона.
            Работаем только с проверенными материалами и даём гарантию по договору.
          </motion.p>

          <motion.div
            className="mt-9 flex flex-col items-center justify-center gap-3 sm:flex-row sm:gap-4"
            initial={{ opacity: 0, y: 28 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.3, ease: 'easeOut' }}
          >
            <GlowButton href="#calculator" className="w-full px-8 py-3.5 text-base sm:w-auto">
              Рассчитать стоимость
            </GlowButton>
            <a
              href="#works"
              className="inline-flex w-full items-center justify-center rounded-lg border border-white/15 bg-zinc-900/70 px-8 py-3.5 text-base font-semibold text-white backdrop-blur-md transition-all duration-300 hover:border-amber-500/50 hover:text-amber-500 active:scale-[0.97] sm:w-auto"
            >
              Смотреть работы
            </a>
          </motion.div>
        </div>

        <motion.div
          className="relative mt-14"
          initial={{ opacity: 0, y: 40, scale: 0.98 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 1, delay: 0.4, ease: 'easeOut' }}
        >
          <div className="relative overflow-hidden rounded-2xl border border-white/10 shadow-2xl shadow-black/60">
            <img
              src={HERO_IMG}
              alt="Премиальный темный автомобиль в студии детейлинга"
              className="h-[280px] w-full object-cover sm:h-[420px] lg:h-[540px]"
              loading="eager"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-zinc-950/90 via-zinc-950/10 to-zinc-950/40" />
            <div className="absolute bottom-5 left-5 right-5 flex flex-wrap gap-2 sm:bottom-8 sm:left-8 sm:gap-3">
              {BADGES.map((b, i) => (
                <motion.div
                  key={b.title}
                  className="flex items-center gap-3 rounded-xl border border-white/10 bg-zinc-900/70 px-4 py-3 backdrop-blur-md"
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: 0.7 + i * 0.15, ease: 'easeOut' }}
                >
                  <b.icon className="h-5 w-5 shrink-0 text-amber-500" />
                  <div className="leading-tight">
                    <div className="text-sm font-bold text-white">{b.title}</div>
                    <div className="text-xs text-zinc-400">{b.sub}</div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
