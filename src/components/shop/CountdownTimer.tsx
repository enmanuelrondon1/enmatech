// src/components/shop/CountdownTimer.tsx
'use client';

import { useEffect, useState } from 'react';

function getTimeLeft(target: Date) {
  const diff = Math.max(0, target.getTime() - Date.now());
  return {
    hours: Math.floor(diff / (1000 * 60 * 60)),
    minutes: Math.floor((diff / (1000 * 60)) % 60),
    seconds: Math.floor((diff / 1000) % 60),
  };
}

export function CountdownTimer({ targetDate }: { targetDate: Date }) {
  const [time, setTime] = useState<{ hours: number; minutes: number; seconds: number } | null>(null);

  useEffect(() => {
    setTime(getTimeLeft(targetDate));
    const interval = setInterval(() => setTime(getTimeLeft(targetDate)), 1000);
    return () => clearInterval(interval);
  }, [targetDate]);

  const pad = (n: number) => n.toString().padStart(2, '0');

  return (
    <div className="flex items-center gap-1 text-sm">
      <span className="text-[var(--color-text-muted)]">Termina en:</span>
      {[time?.hours ?? 0, time?.minutes ?? 0, time?.seconds ?? 0].map((val, i) => (
        <span
          key={i}
          className="rounded bg-[var(--color-text)] px-1.5 py-0.5 font-mono text-xs font-bold text-white"
        >
          {pad(val)}
        </span>
      ))}
    </div>
  );
}