import { useEffect, useState } from 'react';

const FESTIVAL_START = new Date('2027-07-18T18:00:00+03:00').getTime();

type Remaining = {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
};

function getRemaining(): Remaining {
  const diff = Math.max(0, FESTIVAL_START - Date.now());
  return {
    days: Math.floor(diff / 86_400_000),
    hours: Math.floor(diff / 3_600_000) % 24,
    minutes: Math.floor(diff / 60_000) % 60,
    seconds: Math.floor(diff / 1_000) % 60,
  };
}

const pad = (n: number) => String(n).padStart(2, '0');

export default function Countdown() {
  const [time, setTime] = useState<Remaining>(getRemaining);

  useEffect(() => {
    const id = setInterval(() => setTime(getRemaining()), 1000);
    return () => clearInterval(id);
  }, []);

  const units = [
    { value: pad(time.days), label: 'ДНЕЙ' },
    { value: pad(time.hours), label: 'ЧАСОВ' },
    { value: pad(time.minutes), label: 'МИНУТ' },
    { value: pad(time.seconds), label: 'СЕКУНД' },
  ];

  return (
    <div
      className="mt-10 flex items-stretch justify-center gap-3 sm:gap-5"
      style={{ transform: 'translateZ(40px)' }}
    >
      {units.map((unit, i) => (
        <div key={unit.label} className="flex items-center gap-3 sm:gap-5">
          <div className="glass-panel min-w-[68px] px-3 py-3 text-center sm:min-w-[84px] sm:px-5 sm:py-4">
            <span className="neon-text-cyan block font-display text-2xl font-black tabular-nums sm:text-4xl">
              {unit.value}
            </span>
            <span className="mt-1 block text-[9px] font-bold tracking-[0.25em] text-slate-400 sm:text-[10px]">
              {unit.label}
            </span>
          </div>
          {i < units.length - 1 && (
            <span className="animate-pulse font-display text-2xl font-black text-cyber-pink sm:text-3xl">
              :
            </span>
          )}
        </div>
      ))}
    </div>
  );
}
