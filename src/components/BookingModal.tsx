import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { CheckCircle2, Loader2, X } from 'lucide-react';
import { supabase } from '@/lib/supabase';
import type { Tier } from './Tickets';

type Props = {
  tier: Tier | null;
  onClose: () => void;
};

type Status = 'idle' | 'submitting' | 'success' | 'error';

export default function BookingModal({ tier, onClose }: Props) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [quantity, setQuantity] = useState(1);
  const [status, setStatus] = useState<Status>('idle');
  const [errorMsg, setErrorMsg] = useState('');

  useEffect(() => {
    if (tier) {
      setStatus('idle');
      setErrorMsg('');
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [tier]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [onClose]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!tier) return;

    setStatus('submitting');
    setErrorMsg('');

    const { error } = await supabase.from('ticket_orders').insert({
      tier: tier.name,
      name: name.trim(),
      email: email.trim(),
      quantity,
    });

    if (error) {
      setErrorMsg(
        'Не удалось сохранить бронь. Проверьте данные и попробуйте ещё раз.'
      );
      setStatus('error');
      return;
    }

    setStatus('success');
  };

  const total = tier ? tier.price * quantity : 0;

  return (
    <AnimatePresence>
      {tier && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.25 }}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 px-4 backdrop-blur-sm"
          onClick={status === 'success' ? onClose : undefined}
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.92, y: 24 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.92, y: 24 }}
            transition={{ duration: 0.3, ease: 'easeOut' }}
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-md border border-cyber-cyan/30 bg-cyber-panel p-7 shadow-[0_0_60px_rgba(0,243,255,0.15)]"
          >
            <button
              onClick={onClose}
              aria-label="Закрыть"
              className="absolute right-4 top-4 text-slate-400 transition-colors hover:text-cyber-pink"
            >
              <X className="h-5 w-5" />
            </button>

            {status === 'success' ? (
              <div className="py-6 text-center">
                <CheckCircle2 className="mx-auto h-14 w-14 text-cyber-cyan" strokeWidth={1.5} />
                <h3 className="mt-5 font-display text-xl font-bold tracking-wider text-white">
                  БРОНЬ ОФОРМЛЕНА
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-slate-400">
                  {tier.name} · {quantity} шт. · {total.toLocaleString('ru-RU')} ₽
                  <br />
                  Подтверждение придёт на {email}
                </p>
                <button
                  onClick={onClose}
                  className="mt-7 w-full border border-cyber-cyan bg-cyber-cyan/10 px-6 py-3 font-display text-sm font-bold tracking-widest text-cyber-cyan transition-all duration-300 hover:bg-cyber-cyan hover:text-cyber-bg"
                >
                  ГОТОВО
                </button>
              </div>
            ) : (
              <>
                <p className="text-[10px] font-bold tracking-[0.35em] text-cyber-cyan">
                  // БРОНИРОВАНИЕ
                </p>
                <h3 className="mt-2 font-display text-2xl font-bold tracking-wider text-white">
                  {tier.name}
                </h3>
                <p className="mt-1 text-xs text-slate-400">
                  {tier.price.toLocaleString('ru-RU')} ₽ за билет
                </p>

                <form onSubmit={handleSubmit} className="mt-6 space-y-4">
                  <div>
                    <label htmlFor="bk-name" className="text-xs font-bold tracking-wider text-slate-300">
                      ИМЯ
                    </label>
                    <input
                      id="bk-name"
                      type="text"
                      required
                      minLength={2}
                      maxLength={80}
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Как к вам обращаться"
                      className="mt-1.5 w-full border border-white/15 bg-cyber-bg/70 px-4 py-2.5 text-sm text-white placeholder:text-slate-500 outline-none transition-colors focus:border-cyber-cyan"
                    />
                  </div>

                  <div>
                    <label htmlFor="bk-email" className="text-xs font-bold tracking-wider text-slate-300">
                      EMAIL
                    </label>
                    <input
                      id="bk-email"
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="you@neonmail.io"
                      className="mt-1.5 w-full border border-white/15 bg-cyber-bg/70 px-4 py-2.5 text-sm text-white placeholder:text-slate-500 outline-none transition-colors focus:border-cyber-cyan"
                    />
                  </div>

                  <div>
                    <label htmlFor="bk-qty" className="text-xs font-bold tracking-wider text-slate-300">
                      КОЛИЧЕСТВО
                    </label>
                    <select
                      id="bk-qty"
                      value={quantity}
                      onChange={(e) => setQuantity(Number(e.target.value))}
                      className="mt-1.5 w-full border border-white/15 bg-cyber-bg/70 px-4 py-2.5 text-sm text-white outline-none transition-colors focus:border-cyber-cyan"
                    >
                      {[1, 2, 3, 4, 5].map((n) => (
                        <option key={n} value={n} className="bg-cyber-panel">
                          {n}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div className="flex items-center justify-between border-t border-white/10 pt-4">
                    <span className="text-xs tracking-wider text-slate-400">ИТОГО</span>
                    <span className="neon-text-cyan font-display text-xl font-bold">
                      {total.toLocaleString('ru-RU')} ₽
                    </span>
                  </div>

                  {status === 'error' && (
                    <p className="border border-cyber-pink/50 bg-cyber-pink/10 px-4 py-2.5 text-xs text-cyber-pink">
                      {errorMsg}
                    </p>
                  )}

                  <button
                    type="submit"
                    disabled={status === 'submitting'}
                    className="flex w-full items-center justify-center gap-2 border border-cyber-pink bg-cyber-pink/15 px-6 py-3 font-display text-sm font-bold tracking-widest text-cyber-pink transition-all duration-300 hover:bg-cyber-pink hover:text-white hover:shadow-[0_0_24px_rgba(255,0,85,0.6)] disabled:cursor-not-allowed disabled:opacity-60"
                  >
                    {status === 'submitting' && (
                      <Loader2 className="h-4 w-4 animate-spin" />
                    )}
                    {status === 'submitting' ? 'ОТПРАВЛЯЕМ...' : 'ПОДТВЕРДИТЬ БРОНЬ'}
                  </button>
                </form>
              </>
            )}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
