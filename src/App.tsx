import { useCallback, useState } from 'react';
import Header from '@/components/Header';
import Hero from '@/components/Hero';
import Lineup from '@/components/Lineup';
import Schedule from '@/components/Schedule';
import Tickets, { TIERS } from '@/components/Tickets';
import BookingModal from '@/components/BookingModal';
import type { Tier } from '@/components/Tickets';

export default function App() {
  const [selectedTier, setSelectedTier] = useState<Tier | null>(null);

  const openDefaultBooking = useCallback(() => {
    setSelectedTier(TIERS.find((t) => t.recommended) ?? TIERS[0]);
  }, []);

  const closeModal = useCallback(() => setSelectedTier(null), []);

  return (
    <div className="relative min-h-screen overflow-x-hidden bg-cyber-bg">
      <Header onBuyClick={openDefaultBooking} />
      <main>
        <Hero onBuyClick={openDefaultBooking} />
        <Lineup />
        <Schedule />
        <Tickets onSelect={setSelectedTier} />
      </main>

      <footer className="border-t border-white/10 py-10 text-center">
        <p className="font-display text-xs tracking-[0.3em] text-slate-500">
          NEON OVERDRIVE 2027 · МОСКВА · АРТ-ПРОСТРАНСТВО «ЗАВОД»
        </p>
      </footer>

      <BookingModal tier={selectedTier} onClose={closeModal} />
    </div>
  );
}
