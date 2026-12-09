import { useCallback, useEffect, useRef, useState } from 'react';
import { ChevronsLeftRight } from 'lucide-react';
import { Reveal, SectionHeading } from './Reveal';

const BEFORE_IMG =
  'https://images.pexels.com/photos/5233271/pexels-photo-5233271.jpeg?auto=compress&cs=tinysrgb&w=1400';
const AFTER_IMG =
  'https://images.pexels.com/photos/261985/pexels-photo-261985.jpeg?auto=compress&cs=tinysrgb&w=1400';

export default function BeforeAfter() {
  const [pos, setPos] = useState(50);
  const [dragging, setDragging] = useState(false);
  const trackRef = useRef<HTMLDivElement>(null);

  const update = useCallback((clientX: number) => {
    const el = trackRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const pct = ((clientX - rect.left) / rect.width) * 100;
    setPos(Math.min(100, Math.max(0, pct)));
  }, []);

  useEffect(() => {
    if (!dragging) return;
    const onMove = (e: MouseEvent) => update(e.clientX);
    const onTouch = (e: TouchEvent) => {
      if (e.touches[0]) update(e.touches[0].clientX);
    };
    const stop = () => setDragging(false);
    window.addEventListener('mousemove', onMove);
    window.addEventListener('touchmove', onTouch, { passive: true });
    window.addEventListener('mouseup', stop);
    window.addEventListener('touchend', stop);
    return () => {
      window.removeEventListener('mousemove', onMove);
      window.removeEventListener('touchmove', onTouch);
      window.removeEventListener('mouseup', stop);
      window.removeEventListener('touchend', stop);
    };
  }, [dragging, update]);

  return (
    <section id="before-after" className="relative py-20 lg:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Результат"
          title="Разница, которую видно"
          subtitle="Потяните ползунок, чтобы сравнить автомобиль до полировки и химчистки и после работ студии."
        />

        <Reveal delay={0.15} className="mt-12">
          <div
            ref={trackRef}
            className="relative aspect-[16/10] w-full cursor-ew-resize select-none overflow-hidden rounded-2xl border border-white/10 shadow-2xl shadow-black/60 sm:aspect-[16/9]"
            onMouseDown={(e) => {
              setDragging(true);
              update(e.clientX);
            }}
            onTouchStart={(e) => {
              setDragging(true);
              if (e.touches[0]) update(e.touches[0].clientX);
            }}
          >
            <img
              src={AFTER_IMG}
              alt="Автомобиль после детейлинга"
              className="absolute inset-0 h-full w-full object-cover"
              draggable={false}
            />
            <div
              className="absolute inset-0 overflow-hidden"
              style={{ clipPath: `inset(0 ${100 - pos}% 0 0)` }}
            >
              <img
                src={BEFORE_IMG}
                alt="Автомобиль до детейлинга"
                className="absolute inset-0 h-full w-full object-cover"
                draggable={false}
              />
            </div>

            <span className="absolute left-4 top-4 rounded-full border border-white/15 bg-black/60 px-4 py-1.5 text-xs font-bold uppercase tracking-[0.2em] text-white backdrop-blur-md">
              До
            </span>
            <span className="absolute right-4 top-4 rounded-full border border-amber-500/40 bg-amber-500/20 px-4 py-1.5 text-xs font-bold uppercase tracking-[0.2em] text-amber-400 backdrop-blur-md">
              После
            </span>

            <div
              className="absolute inset-y-0 w-0.5 bg-amber-500 shadow-[0_0_16px_rgba(245,158,11,0.8)]"
              style={{ left: `${pos}%` }}
            >
              <div
                className={`absolute left-1/2 top-1/2 flex h-12 w-12 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border border-amber-500/60 bg-zinc-950/90 text-amber-500 shadow-[0_0_24px_rgba(245,158,11,0.5)] transition-transform ${
                  dragging ? 'scale-110' : ''
                }`}
              >
                <ChevronsLeftRight className="h-5 w-5" />
              </div>
            </div>
          </div>

          <p className="mt-4 text-center text-sm text-zinc-500">
            Полировка кузова с восстановлением геометрии ЛКП и глубокая химчистка салона
          </p>
        </Reveal>
      </div>
    </section>
  );
}
