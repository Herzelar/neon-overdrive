import { motion } from 'framer-motion';
import { Check, Zap } from 'lucide-react';

export type Tier = {
  id: string;
  name: string;
  price: number;
  tagline: string;
  perks: string[];
  recommended?: boolean;
};

export const TIERS: Tier[] = [
  {
    id: 'standard',
    name: 'Standard',
    price: 3500,
    tagline: 'Базовый доступ на всю ночь',
    perks: [
      'Вход на все сцены завода',
      'Доступ к выставке нейро-арта',
      'Кибербраслет с NFC-доступом',
    ],
  },
  {
    id: 'vip',
    name: 'VIP',
    price: 7500,
    tagline: 'Свобода и комфорт',
    recommended: true,
    perks: [
      'Всё из тарифа Standard',
      'VIP-трибуна у главной сцены',
      'Отдельный бар и санзона',
      'Мерч-набор фестиваля',
    ],
  },
  {
    id: 'cyberpass',
    name: 'Cyber-Pass',
    price: 14000,
    tagline: 'Полное погружение',
    perks: [
      'Всё из тарифа VIP',
      'Backstage-тур и встреча с артистами',
      'Доступ к afterparty в ангаре №7',
      'Именная неоновая карта «Резидент сети»',
    ],
  },
];

type Props = {
  onSelect: (tier: Tier) => void;
};

export default function Tickets({ onSelect }: Props) {
  return (
    <section id="tickets" className="relative mx-auto max-w-6xl px-5 py-24 sm:py-32">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-80px' }}
        transition={{ duration: 0.7 }}
        className="text-center"
      >
        <p className="font-display text-xs font-bold tracking-[0.4em] text-cyber-pink">
          // ACCESS
        </p>
        <h2 className="mt-4 font-display text-3xl font-black tracking-wide text-white sm:text-5xl">
          ВЫБЕРИ <span className="neon-text-cyan">СВОЙ УРОВЕНЬ</span>
        </h2>
        <p className="mx-auto mt-4 max-w-xl text-sm text-slate-400 sm:text-base">
          Количество билетов ограничено. Бронирование — через форму ниже,
          подтверждение придёт на почту.
        </p>
      </motion.div>

      <div className="mt-14 grid gap-6 md:grid-cols-3">
        {TIERS.map((tier, i) => (
          <motion.div
            key={tier.id}
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.6, delay: i * 0.15 }}
            className={`relative flex flex-col p-7 transition-all duration-300 hover:-translate-y-2 ${
              tier.recommended
                ? 'border-2 border-cyber-pink bg-cyber-panel/80 shadow-[0_0_40px_rgba(255,0,85,0.25)]'
                : 'border border-white/10 bg-cyber-panel/60 hover:border-cyber-cyan/50 hover:shadow-[0_0_28px_rgba(0,243,255,0.2)]'
            }`}
          >
            {tier.recommended && (
              <span className="absolute -top-3 left-1/2 flex -translate-x-1/2 items-center gap-1.5 whitespace-nowrap border border-cyber-pink bg-cyber-bg px-3 py-1 text-[10px] font-bold tracking-[0.25em] text-cyber-pink">
                <Zap className="h-3 w-3" />
                РЕКОМЕНДУЕМ
              </span>
            )}

            <h3 className="font-display text-xl font-bold tracking-wider text-white">
              {tier.name}
            </h3>
            <p className="mt-1 text-xs text-slate-400">{tier.tagline}</p>

            <p className="mt-6 font-display text-4xl font-black text-white">
              {tier.price.toLocaleString('ru-RU')}
              <span className="ml-2 text-sm font-bold text-slate-400">₽</span>
            </p>

            <ul className="mt-6 flex-1 space-y-3">
              {tier.perks.map((perk) => (
                <li key={perk} className="flex items-start gap-2.5 text-sm text-slate-300">
                  <Check
                    className={`mt-0.5 h-4 w-4 shrink-0 ${
                      tier.recommended ? 'text-cyber-pink' : 'text-cyber-cyan'
                    }`}
                  />
                  {perk}
                </li>
              ))}
            </ul>

            <button
              onClick={() => onSelect(tier)}
              className={`mt-8 w-full border px-6 py-3 font-display text-sm font-bold tracking-widest transition-all duration-300 ${
                tier.recommended
                  ? 'border-cyber-pink bg-cyber-pink/15 text-cyber-pink hover:bg-cyber-pink hover:text-white hover:shadow-[0_0_24px_rgba(255,0,85,0.6)]'
                  : 'border-cyber-cyan/60 text-cyber-cyan hover:bg-cyber-cyan hover:text-cyber-bg hover:shadow-[0_0_24px_rgba(0,243,255,0.5)]'
              }`}
            >
              ЗАБРОНИРОВАТЬ
            </button>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
