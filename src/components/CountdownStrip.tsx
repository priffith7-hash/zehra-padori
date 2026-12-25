import { useEffect, useState } from 'react';

interface TimeLeft {
  isBirthdayToday: boolean;
  targetYear: number;
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
}

function getTimeUntilJan25(): TimeLeft {
  const now = new Date();
  const isBirthdayToday = now.getMonth() === 0 && now.getDate() === 25;

  let targetYear = now.getFullYear();
  const thisYearJan25 = new Date(targetYear, 0, 25, 0, 0, 0);
  if (now >= thisYearJan25 && !isBirthdayToday) {
    targetYear += 1;
  }

  const target = new Date(targetYear, 0, 25, 0, 0, 0);
  const diff = Math.max(0, target.getTime() - now.getTime());

  const days = Math.floor(diff / (1000 * 60 * 60 * 24));
  const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
  const minutes = Math.floor((diff / (1000 * 60)) % 60);
  const seconds = Math.floor((diff / 1000) % 60);

  return { isBirthdayToday, targetYear, days, hours, minutes, seconds };
}

function pad(n: number): string {
  return String(n).padStart(2, '0');
}

export function CountdownStrip() {
  const [time, setTime] = useState<TimeLeft>(() => getTimeUntilJan25());

  useEffect(() => {
    const id = window.setInterval(() => {
      setTime(getTimeUntilJan25());
    }, 1000);
    return () => window.clearInterval(id);
  }, []);

  if (time.isBirthdayToday) {
    return (
      <div className="grid grid-cols-1 md:grid-cols-4 border border-[#eedde3] bg-[#fff4f6] rounded-xl overflow-hidden">
        <div className="md:col-span-4 px-6 py-5 flex flex-wrap items-center justify-between gap-4">
          <p className="font-display text-xl sm:text-2xl text-[#2a1f24]">
            Today is 25 January — Happy Birthday, Zehra!
          </p>
          <span className="font-mono text-xs text-[#b82954] tabular-nums">
            Day 00 · Celebration Active
          </span>
        </div>
      </div>
    );
  }

  const items = [
    { label: 'Days', value: pad(time.days), sub: 'Until 25 January' },
    { label: 'Hours', value: pad(time.hours), sub: 'And counting' },
    { label: 'Minutes', value: pad(time.minutes), sub: 'Closer every tick' },
    { label: 'Seconds', value: pad(time.seconds), sub: `Birthday ${time.targetYear}` },
  ];

  return (
    <div
      className="grid grid-cols-2 lg:grid-cols-4 border border-[#eedde3] bg-white rounded-xl overflow-hidden divide-x divide-y lg:divide-y-0 divide-[#eedde3]"
      aria-label="Countdown to Zehra's birthday on 25 January"
    >
      {items.map((item) => (
        <div key={item.label} className="px-6 py-5 flex flex-col gap-1">
          <span className="text-xs font-medium text-[#6b5660]">{item.label}</span>
          <span className="font-mono text-3xl sm:text-4xl font-medium tracking-tight text-[#2a1f24] tabular-nums">
            {item.value}
          </span>
          <span className="text-xs text-[#6b5660]">{item.sub}</span>
        </div>
      ))}
    </div>
  );
}
