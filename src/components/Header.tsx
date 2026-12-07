import { motion } from 'framer-motion';

type Props = {
  onBuyClick: () => void;
};

export default function Header({ onBuyClick }: Props) {
  return (
    <motion.header
      initial={{ y: -70, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.7, ease: 'easeOut' }}
      className="fixed top-0 left-0 right-0 z-40 border-b border-cyber-cyan/15 bg-cyber-bg/60 backdrop-blur-xl"
    >
      <div className="mx-auto flex max-w-6xl items-center justify-between px-5 py-3.5">
        <a href="#top" className="font-display text-sm font-bold tracking-[0.25em] text-white sm:text-base">
          NEON<span className="neon-text-cyan">OVERDRIVE</span>
        </a>

        <nav className="hidden items-center gap-8 text-sm tracking-wide text-slate-300 md:flex">
          <a href="#lineup" className="transition-colors hover:text-cyber-cyan">Программа</a>
          <a href="#schedule" className="transition-colors hover:text-cyber-cyan">Тайминг</a>
          <a href="#tickets" className="transition-colors hover:text-cyber-cyan">Билеты</a>
        </nav>

        <button
          onClick={onBuyClick}
          className="group relative overflow-hidden border border-cyber-pink/70 px-5 py-2 font-display text-xs font-bold tracking-widest text-cyber-pink transition-all duration-300 hover:shadow-[0_0_18px_rgba(255,0,85,0.6)] sm:text-sm"
        >
          <span className="relative z-10 transition-colors duration-300 group-hover:text-white">
            КУПИТЬ БИЛЕТ
          </span>
          <span className="absolute inset-0 -translate-x-full bg-gradient-to-r from-cyber-pink to-[#ff4d88] transition-transform duration-300 group-hover:translate-x-0" />
        </button>
      </div>
    </motion.header>
  );
}
