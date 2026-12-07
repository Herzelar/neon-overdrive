import { useRef } from 'react';
import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion';
import { CalendarDays, MapPin } from 'lucide-react';
import Countdown from './Countdown';

type Props = {
  onBuyClick: () => void;
};

export default function Hero({ onBuyClick }: Props) {
  const cardRef = useRef<HTMLDivElement>(null);

  const mx = useMotionValue(0.5);
  const my = useMotionValue(0.5);

  const springConfig = { stiffness: 150, damping: 20, mass: 0.4 };
  const sx = useSpring(mx, springConfig);
  const sy = useSpring(my, springConfig);

  const rotateX = useTransform(sy, [0, 1], [10, -10]);
  const rotateY = useTransform(sx, [0, 1], [-12, 12]);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = cardRef.current?.getBoundingClientRect();
    if (!rect) return;
    mx.set((e.clientX - rect.left) / rect.width);
    my.set((e.clientY - rect.top) / rect.height);
  };

  const resetTilt = () => {
    mx.set(0.5);
    my.set(0.5);
  };

  return (
    <section id="top" className="relative flex min-h-screen items-center justify-center overflow-hidden px-4 pt-24 pb-16">
      {/* Animated grid */}
      <div className="grid-bg absolute inset-0" />

      {/* Radial glows */}
      <div className="animate-pulse-glow absolute -top-32 left-1/4 h-[480px] w-[480px] rounded-full bg-cyber-cyan/15 blur-[130px]" />
      <div
        className="animate-pulse-glow absolute bottom-0 right-1/4 h-[520px] w-[520px] rounded-full bg-cyber-pink/15 blur-[140px]"
        style={{ animationDelay: '2.5s' }}
      />

      {/* Scanline */}
      <div className="scanline pointer-events-none absolute left-0 h-px w-full bg-gradient-to-r from-transparent via-cyber-cyan/50 to-transparent" />

      {/* Vignette */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_35%,#04060e_85%)]" />

      {/* 3D tilt card */}
      <div
        ref={cardRef}
        onMouseMove={handleMouseMove}
        onMouseLeave={resetTilt}
        className="relative z-10 w-full max-w-4xl [perspective:1200px]"
      >
        <motion.div
          style={{ rotateX, rotateY, transformStyle: 'preserve-3d' }}
          className="glass-panel relative mx-auto px-6 py-14 text-center sm:px-12 sm:py-20"
        >
          <motion.p
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.25, duration: 0.7 }}
            className="font-display text-xs font-bold tracking-[0.5em] text-cyber-cyan sm:text-sm"
          >
            КИБЕРПАНК-ФЕСТИВАЛЬ
          </motion.p>

          <motion.h1
            initial={{ opacity: 0, y: 26 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4, duration: 0.8 }}
            data-text="NEON OVERDRIVE"
            className="glitch mt-6 font-display text-4xl font-black tracking-wider text-white sm:text-6xl md:text-7xl lg:text-8xl"
          >
            NEON OVERDRIVE
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 26 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.55, duration: 0.8 }}
            className="mt-4 font-display text-xl font-bold tracking-[0.3em] text-white/90 sm:text-2xl"
          >
            20<span className="neon-text-pink">27</span>
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 26 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.7, duration: 0.8 }}
            className="mt-8 flex flex-col items-center justify-center gap-3 text-sm text-slate-300 sm:flex-row sm:gap-10 sm:text-base"
          >
            <span className="flex items-center gap-2">
              <CalendarDays className="h-5 w-5 text-cyber-cyan" />
              18 июля 2027 · 18:00 — 06:00
            </span>
            <span className="hidden h-1 w-1 rounded-full bg-cyber-pink sm:block" />
            <span className="flex items-center gap-2">
              <MapPin className="h-5 w-5 text-cyber-pink" />
              Москва, Арт-пространство «Завод»
            </span>
          </motion.div>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.85, duration: 0.8 }}
            className="mx-auto mt-6 max-w-xl text-sm leading-relaxed text-slate-400 sm:text-base"
          >
            Ночь на стыке будущего и настоящего: живые сеты, иммерсивные
            инсталляции, нейро-арт и synthesized reality. Подключайся к сети.
          </motion.p>

          <Countdown />

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1, duration: 0.8 }}
            style={{ transform: 'translateZ(50px)' }}
            className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row"
          >
            <button
              onClick={onBuyClick}
              className="w-full border border-cyber-cyan bg-cyber-cyan/10 px-8 py-3.5 font-display text-sm font-bold tracking-widest text-cyber-cyan transition-all duration-300 hover:bg-cyber-cyan hover:text-cyber-bg hover:shadow-[0_0_28px_rgba(0,243,255,0.55)] sm:w-auto"
            >
              КУПИТЬ БИЛЕТ
            </button>
            <a
              href="#lineup"
              className="w-full border border-white/20 px-8 py-3.5 font-display text-sm font-bold tracking-widest text-white/80 transition-all duration-300 hover:border-cyber-pink hover:text-cyber-pink sm:w-auto"
            >
              ПРОГРАММА
            </a>
          </motion.div>
        </motion.div>
      </div>

      {/* Scroll hint */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.4 }}
        className="absolute bottom-6 left-1/2 z-10 -translate-x-1/2"
      >
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ repeat: Infinity, duration: 1.8, ease: 'easeInOut' }}
          className="flex flex-col items-center gap-1 text-cyber-cyan/70"
        >
          <span className="text-[10px] tracking-[0.3em]">СКРОЛЛ</span>
          <div className="h-8 w-px bg-gradient-to-b from-cyber-cyan to-transparent" />
        </motion.div>
      </motion.div>
    </section>
  );
}
