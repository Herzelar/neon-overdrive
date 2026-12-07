import { motion } from 'framer-motion';

const events = [
  {
    time: '18:00',
    title: 'Открытие ворот',
    description: 'Вход через главный шлюз, иммерсивный туннель и welcome-дринк.',
    accent: 'cyan' as const,
  },
  {
    time: '19:00',
    title: 'Нейро-арт выставка',
    description: 'Инсталляции на стыке биологии и кода, AR-граффити в цехах завода.',
    accent: 'pink' as const,
  },
  {
    time: '20:30',
    title: 'Лекция: «Сознание в машинном сне»',
    description: 'Мирада Нор о нейроинтерфейсах и этике цифровых двойников.',
    accent: 'cyan' as const,
  },
  {
    time: '22:00',
    title: 'VECTOR SAINT — live set',
    description: 'Трёхчасовой синтвейв-марафон на главной сцене «Реактор».',
    accent: 'pink' as const,
  },
  {
    time: '01:00',
    title: 'Cyber-баттл: человек против машины',
    description: 'Роботизированная ударная установка UNIT-77 против живого барабанщика.',
    accent: 'cyan' as const,
  },
  {
    time: '03:00',
    title: 'Afterparty в ангаре №7',
    description: 'Тёмная техно-зона, лазерный купол и секретный второй сет хедлайнера.',
    accent: 'pink' as const,
  },
];

const dotStyles = {
  cyan: 'border-cyber-cyan bg-cyber-cyan shadow-[0_0_14px_rgba(0,243,255,0.8)]',
  pink: 'border-cyber-pink bg-cyber-pink shadow-[0_0_14px_rgba(255,0,85,0.8)]',
};

const timeStyles = {
  cyan: 'text-cyber-cyan',
  pink: 'text-cyber-pink',
};

export default function Schedule() {
  return (
    <section id="schedule" className="relative mx-auto max-w-4xl px-5 py-24 sm:py-32">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-80px' }}
        transition={{ duration: 0.7 }}
        className="text-center"
      >
        <p className="font-display text-xs font-bold tracking-[0.4em] text-cyber-cyan">
          // TIMELINE
        </p>
        <h2 className="mt-4 font-display text-3xl font-black tracking-wide text-white sm:text-5xl">
          ТАЙМИНГ <span className="neon-text-pink">НОЧИ</span>
        </h2>
      </motion.div>

      <div className="relative mt-16">
        {/* Vertical line */}
        <div className="absolute left-4 top-0 h-full w-px bg-gradient-to-b from-cyber-cyan/60 via-cyber-pink/40 to-transparent sm:left-1/2" />

        <div className="space-y-12">
          {events.map((event, i) => (
            <motion.div
              key={event.time + event.title}
              initial={{ opacity: 0, y: 36 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.6, delay: 0.05 * i }}
              className={`relative flex pl-12 sm:w-1/2 sm:pl-0 ${
                i % 2 === 0
                  ? 'sm:pr-12 sm:text-right'
                  : 'sm:ml-auto sm:pl-12'
              }`}
            >
              {/* Dot on the line */}
              <span
                className={`absolute left-4 top-1.5 h-3.5 w-3.5 -translate-x-1/2 rounded-full border-2 ${
                  dotStyles[event.accent]
                } ${
                  i % 2 === 0
                    ? 'sm:left-full'
                    : 'sm:left-0'
                }`}
              />
              <div className="glass-panel w-full p-5 text-left transition-colors duration-300 hover:border-white/25">
                <span className={`font-display text-lg font-bold tracking-widest ${timeStyles[event.accent]}`}>
                  {event.time}
                </span>
                <h3 className="mt-1.5 font-display text-base font-bold tracking-wide text-white">
                  {event.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-400">
                  {event.description}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
