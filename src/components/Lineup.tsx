import { motion } from 'framer-motion';
import { Music, Brain, Bot } from 'lucide-react';

const acts = [
  {
    icon: Music,
    role: 'HEADLINER · LIVE SET',
    name: 'VECTOR SAINT',
    description:
      'Синтвейв-легенда из Берлина. Аналоговые синтезаторы, модульные секвенсоры и трёхчасовой сет на закате.',
    accent: 'cyan' as const,
  },
  {
    icon: Brain,
    role: 'SPOKEN WORD · AI LAB',
    name: 'МИРАДА НОР',
    description:
      'Художница и исследовательница нейроинтерфейсов. Лекция-перформанс о сознании в эпоху машинного сна.',
    accent: 'pink' as const,
  },
  {
    icon: Bot,
    role: 'CLOSING · ROBOTIC DRUMS',
    name: 'UNIT-77',
    description:
      'Гибрид человека и машины: роботизированная ударная установка и живой вокал в реальном времени.',
    accent: 'cyan' as const,
  },
];

const accentStyles = {
  cyan: {
    iconColor: 'text-cyber-cyan',
    hoverShadow: 'hover:shadow-[0_0_36px_rgba(0,243,255,0.35)]',
    hoverBorder: 'hover:border-cyber-cyan/80',
    glow: 'bg-cyber-cyan/20 blur-[70px]',
  },
  pink: {
    iconColor: 'text-cyber-pink',
    hoverShadow: 'hover:shadow-[0_0_36px_rgba(255,0,85,0.35)]',
    hoverBorder: 'hover:border-cyber-pink/80',
    glow: 'bg-cyber-pink/20 blur-[70px]',
  },
};

export default function Lineup() {
  return (
    <section id="lineup" className="relative mx-auto max-w-6xl px-5 py-24 sm:py-32">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-80px' }}
        transition={{ duration: 0.7 }}
        className="text-center"
      >
        <p className="font-display text-xs font-bold tracking-[0.4em] text-cyber-pink">
          // LINEUP
        </p>
        <h2 className="mt-4 font-display text-3xl font-black tracking-wide text-white sm:text-5xl">
          ХЕДЛАЙНЕРЫ И <span className="neon-text-cyan">ПРОГРАММА</span>
        </h2>
      </motion.div>

      <div className="mt-14 grid gap-6 md:grid-cols-3">
        {acts.map((act, i) => {
          const style = accentStyles[act.accent];
          return (
            <motion.article
              key={act.name}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.6, delay: i * 0.15 }}
              className={`group relative overflow-hidden border border-white/10 bg-cyber-panel/70 p-7 transition-all duration-300 hover:-translate-y-2 ${style.hoverBorder} ${style.hoverShadow}`}
            >
              <div
                className={`absolute -top-16 right-0 h-36 w-36 rounded-full ${style.glow} opacity-0 transition-opacity duration-500 group-hover:opacity-100`}
              />
              <act.icon className={`h-10 w-10 ${style.iconColor}`} strokeWidth={1.5} />
              <p className={`mt-6 text-[10px] font-bold tracking-[0.3em] ${style.iconColor}`}>
                {act.role}
              </p>
              <h3 className="mt-2 font-display text-xl font-bold tracking-wider text-white">
                {act.name}
              </h3>
              <p className="mt-4 text-sm leading-relaxed text-slate-400">
                {act.description}
              </p>
            </motion.article>
          );
        })}
      </div>
    </section>
  );
}
