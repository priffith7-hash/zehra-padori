import { useState } from 'react';
import { Flame, RotateCcw, Wind } from 'lucide-react';

interface BirthdayCakeWidgetProps {
  onAllOut: () => void;
}

const CANDLE_COLORS = ['#f48fb1', '#fbd38d', '#90cdf4', '#f6ad95', '#a7f3d0'];
const CANDLE_LABELS = ['Health', 'Joy', 'Peace', 'Success', 'Best Year'];

export function BirthdayCakeWidget({ onAllOut }: BirthdayCakeWidgetProps) {
  const [lit, setLit] = useState<boolean[]>([true, true, true, true, true]);
  const [smokeTick, setSmokeTick] = useState<number[]>([0, 0, 0, 0, 0]);
  const [wished, setWished] = useState(false);

  const litCount = lit.filter(Boolean).length;

  const extinguishOne = (idx: number) => {
    if (!lit[idx]) return;
    setLit((prev) => {
      const next = [...prev];
      next[idx] = false;
      if (next.every((v) => !v)) {
        setWished(true);
        onAllOut();
      }
      return next;
    });
    setSmokeTick((prev) => {
      const next = [...prev];
      next[idx] += 1;
      return next;
    });
  };

  const blowAll = () => {
    if (litCount === 0) return;
    setSmokeTick((prev) => prev.map((t, i) => (lit[i] ? t + 1 : t)));
    setLit([false, false, false, false, false]);
    setWished(true);
    onAllOut();
  };

  const relightAll = () => {
    setLit([true, true, true, true, true]);
    setWished(false);
  };

  return (
    <div className="bg-white border border-[#eedde3] rounded-xl p-6 sm:p-7 flex flex-col justify-between h-full">
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div>
          <p className="text-xs text-[#6b5660] mb-1">
            Interactive Cake · Click each candle or blow all out
          </p>
          <h3 className="font-display text-2xl sm:text-3xl text-[#2a1f24] tracking-tight">
            Make a wish for 25 January
          </h3>
        </div>
        <span className="font-mono text-xs text-[#b82954] tabular-nums">
          {litCount}/5 lit
        </span>
      </div>

      {/* Custom Crisp SVG Strawberry Cake with Clickable Candles */}
      <div className="my-6 rounded-xl bg-[#fff4f6] paper-grid border border-[#f5dce4] px-4 pt-10 pb-6 flex flex-col items-center justify-center relative overflow-hidden">
        <svg
          viewBox="0 0 380 225"
          className="w-full max-w-[380px] h-auto select-none"
          role="img"
          aria-label="Illustrated strawberry cream birthday cake with five interactive candles"
        >
          {/* Cake Plate */}
          <ellipse cx="190" cy="196" rx="142" ry="16" fill="#f0dce3" />
          <ellipse cx="190" cy="191" rx="134" ry="14" fill="#ffffff" stroke="#e4c8d1" strokeWidth="1.5" />

          {/* Bottom Cake Tier */}
          <rect x="78" y="132" width="224" height="58" rx="14" fill="#fff7f9" stroke="#e7c6d1" strokeWidth="1.5" />
          <path d="M78 158 Q106 172 134 158 T190 158 T246 158 T302 158 L302 136 Q302 132 296 132 L84 132 Q78 132 78 136 Z" fill="#ffd9e5" />
          {/* Dainty frosting dots */}
          {[96, 128, 160, 190, 220, 252, 284].map((cx) => (
            <circle key={`d-${cx}`} cx={cx} cy="179" r="3" fill="#e9a9be" />
          ))}

          {/* Top Cake Tier */}
          <rect x="106" y="88" width="168" height="46" rx="12" fill="#ffffff" stroke="#e7c6d1" strokeWidth="1.5" />
          <path d="M106 105 Q128 118 150 105 T194 105 T238 105 T274 105 L274 96 Q274 88 264 88 L116 88 Q106 88 106 96 Z" fill="#fce4ec" />

          {/* Cute Strawberries on top edge */}
          {[122, 190, 258].map((x) => (
            <g key={`sb-${x}`} transform={`translate(${x}, 86)`}>
              <path d="M-8 0 Q-8 -10 0 -12 Q8 -10 8 0 Q5 5 0 6 Q-5 5 -8 0 Z" fill="#d93868" />
              <path d="M-5 -11 Q0 -15 5 -11 Q2 -9 0 -9 Q-2 -9 -5 -11 Z" fill="#2e8b63" />
              <circle cx="-2.5" cy="-4" r="0.8" fill="#ffe1ea" />
              <circle cx="2.5" cy="-2" r="0.8" fill="#ffe1ea" />
            </g>
          ))}

          {/* Tiny chamomile daisies on side */}
          {[118, 262].map((dx) => (
            <g key={`fl-${dx}`} transform={`translate(${dx}, 148)`}>
              {[0, 60, 120, 180, 240, 300].map((deg) => (
                <ellipse
                  key={deg}
                  cx="0"
                  cy="-5"
                  rx="2.3"
                  ry="4"
                  fill="#ffffff"
                  stroke="#f1dce3"
                  strokeWidth="0.6"
                  transform={`rotate(${deg})`}
                />
              ))}
              <circle cx="0" cy="0" r="3" fill="#f4b441" />
            </g>
          ))}

          {/* Five Interactive Candles */}
          {[126, 158, 190, 222, 254].map((cx, i) => {
            const isLit = lit[i];
            const color = CANDLE_COLORS[i];
            return (
              <g
                key={`candle-${i}`}
                onClick={() => extinguishOne(i)}
                className={isLit ? 'cursor-pointer' : 'cursor-default'}
                role="button"
                tabIndex={0}
                aria-label={`${CANDLE_LABELS[i]} candle ${isLit ? 'lit, click to blow out' : 'blown out'}`}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    extinguishOne(i);
                  }
                }}
              >
                {/* Candle Stick */}
                <rect x={cx - 5.5} y="46" width="11" height="43" rx="3" fill={color} stroke="#2a1f24" strokeWidth="1" strokeOpacity="0.16" />
                <line x1={cx - 4} y1="54" x2={cx + 4} y2="62" stroke="#ffffff" strokeWidth="2" strokeOpacity="0.7" />
                <line x1={cx - 4} y1="68" x2={cx + 4} y2="76" stroke="#ffffff" strokeWidth="2" strokeOpacity="0.7" />
                {/* Wick */}
                <line x1={cx} y1="40" x2={cx} y2="46" stroke="#3a2a31" strokeWidth="2" strokeLinecap="round" />
                {/* Hit area for easy clicking */}
                <rect x={cx - 14} y="10" width="28" height="78" fill="transparent" />

                {isLit ? (
                  <g className="candle-flame">
                    <ellipse cx={cx} cy="30" rx="8" ry="12" fill="#f9d976" opacity="0.45" />
                    <path
                      d={`M${cx} 18 C${cx + 7} 27, ${cx + 6} 37, ${cx} 39 C${cx - 6} 37, ${cx - 7} 27, ${cx} 18 Z`}
                      fill="#f59e0b"
                    />
                    <path
                      d={`M${cx} 25 C${cx + 3.5} 30, ${cx + 3} 36, ${cx} 37 C${cx - 3} 36, ${cx - 3.5} 30, ${cx} 25 Z`}
                      fill="#fef3c7"
                    />
                  </g>
                ) : (
                  smokeTick[i] > 0 && (
                    <g key={`sm-${i}-${smokeTick[i]}`} className="candle-smoke">
                      <circle cx={cx} cy="34" r="4.5" fill="#d8c8cf" />
                      <circle cx={cx + 4} cy="27" r="3.5" fill="#e5d9de" />
                    </g>
                  )
                )}
              </g>
            );
          })}
        </svg>

        {wished ? (
          <div className="crisp-settle mt-3 text-center">
            <p className="font-display text-lg text-[#b82954]">
              Wish sent for 25 January — may every single one come true for you, Zehra.
            </p>
          </div>
        ) : (
          <div className="mt-3 flex flex-wrap items-center justify-center gap-x-3 gap-y-1 text-xs text-[#6b5660]">
            {CANDLE_LABELS.map((label, i) => (
              <span key={label} className={lit[i] ? 'text-[#2a1f24] font-medium' : 'line-through opacity-55'}>
                {label}
              </span>
            ))}
          </div>
        )}
      </div>

      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-3">
          {litCount > 0 ? (
            <button
              type="button"
              onClick={blowAll}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-[#d93868] text-white text-sm font-medium hover:bg-[#b82954] transition-colors cursor-pointer whitespace-nowrap shrink-0"
            >
              <Wind className="w-4 h-4" />
              Blow Out Candles
            </button>
          ) : (
            <button
              type="button"
              onClick={relightAll}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-[#2a1f24] text-white text-sm font-medium hover:bg-[#403037] transition-colors cursor-pointer whitespace-nowrap shrink-0"
            >
              <Flame className="w-4 h-4" />
              Relight Candles
            </button>
          )}
          <button
            type="button"
            onClick={relightAll}
            className="inline-flex items-center gap-1.5 px-3 py-2.5 rounded-lg border border-[#eedde3] text-sm font-medium text-[#2a1f24] hover:bg-[#fff4f6] transition-colors cursor-pointer whitespace-nowrap shrink-0"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            Reset
          </button>
        </div>
        <span className="text-xs text-[#6b5660]">
          Strawberry cream · Baked for Zehra
        </span>
      </div>
    </div>
  );
}
