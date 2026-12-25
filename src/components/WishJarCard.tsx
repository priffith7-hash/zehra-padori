import { useEffect, useState } from 'react';
import { Shuffle } from 'lucide-react';
import { JAR_NOTES } from '../data/zehraData';

const STORAGE_KEY = 'zehra_jar_seen_v1';

export function WishJarCard() {
  const [seenIndices, setSeenIndices] = useState<number[]>(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (Array.isArray(parsed)) return parsed.filter((n) => typeof n === 'number');
      }
    } catch {
      // ignore storage errors
    }
    return [0];
  });

  const [activeIndex, setActiveIndex] = useState<number>(() => seenIndices[seenIndices.length - 1] ?? 0);
  const [popKey, setPopKey] = useState(0);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(seenIndices));
    } catch {
      // ignore storage errors
    }
  }, [seenIndices]);

  const drawNote = () => {
    const remaining = JAR_NOTES.map((_, i) => i).filter((i) => !seenIndices.includes(i));
    let nextIdx: number;
    if (remaining.length === 0) {
      nextIdx = Math.floor(Math.random() * JAR_NOTES.length);
      setSeenIndices([nextIdx]);
    } else {
      nextIdx = remaining[Math.floor(Math.random() * remaining.length)];
      setSeenIndices((prev) => [...prev, nextIdx]);
    }
    setActiveIndex(nextIdx);
    setPopKey((k) => k + 1);
  };

  return (
    <div className="bg-[#fffbeb] border border-[#f2e2b6] rounded-xl p-6 sm:p-7 flex flex-col justify-between h-full">
      <div className="flex items-start justify-between gap-3">
        <div>
          <p className="text-xs text-[#7a6332] mb-1">Jar of Little Reminders</p>
          <h3 className="font-display text-2xl text-[#2a1f24] tracking-tight">
            18 sweet notes for you
          </h3>
        </div>
        <span className="font-mono text-xs text-[#9c6b12] tabular-nums">
          {seenIndices.length}/{JAR_NOTES.length}
        </span>
      </div>

      {/* Note slip visual */}
      <div className="my-6 flex flex-col items-center justify-center flex-1">
        <div
          key={popKey}
          className="crisp-settle w-full bg-white border border-[#ecd9a4] rounded-xl p-6 shadow-sm text-center min-h-[168px] flex flex-col items-center justify-center"
        >
          <span className="font-mono text-xs text-[#a57316] mb-3 tabular-nums">
            Note #{String(activeIndex + 1).padStart(2, '0')}
          </span>
          <p className="font-display text-xl leading-relaxed text-[#2a1f24]">
            “{JAR_NOTES[activeIndex]}”
          </p>
        </div>

        {/* Minimal crisp folded-paper progress bars */}
        <div className="mt-4 w-full grid grid-cols-18 gap-1" aria-hidden="true">
          {JAR_NOTES.map((_, i) => (
            <span
              key={i}
              className={`h-1.5 rounded-full transition-colors ${
                seenIndices.includes(i) ? 'bg-[#d98e0b]' : 'bg-[#f0e1b5]'
              }`}
            />
          ))}
        </div>
      </div>

      <div className="flex items-center justify-between gap-3">
        <button
          type="button"
          onClick={drawNote}
          className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-[#2a1f24] text-white text-sm font-medium hover:bg-[#3f3037] transition-colors cursor-pointer whitespace-nowrap shrink-0"
        >
          <Shuffle className="w-4 h-4" />
          Pull Another Note
        </button>
        <span className="text-xs text-[#7a6332]">Saved as you read</span>
      </div>
    </div>
  );
}
