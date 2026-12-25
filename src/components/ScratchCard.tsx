import { useCallback, useEffect, useRef, useState } from 'react';
import { RotateCcw, Sparkles } from 'lucide-react';

interface ScratchCardProps {
  onComplete: () => void;
}

export function ScratchCard({ onComplete }: ScratchCardProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const drawingRef = useRef(false);
  const completedRef = useRef(false);
  const [revealed, setRevealed] = useState(false);

  const paintFoil = useCallback(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const rect = canvas.getBoundingClientRect();
    const w = Math.max(rect.width, 300);
    const h = Math.max(rect.height, 190);
    canvas.width = w;
    canvas.height = h;

    // Bright rose-gold satin foil gradient
    const grad = ctx.createLinearGradient(0, 0, w, h);
    grad.addColorStop(0, '#f3d1dc');
    grad.addColorStop(0.35, '#fbe5d6');
    grad.addColorStop(0.65, '#f2c4d3');
    grad.addColorStop(1, '#f7d9b5');

    ctx.globalCompositeOperation = 'source-over';
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, w, h);

    // Subtle crisp diagonal shimmer stripes
    ctx.strokeStyle = 'rgba(255, 255, 255, 0.42)';
    ctx.lineWidth = 2;
    for (let x = -h; x < w + h; x += 22) {
      ctx.beginPath();
      ctx.moveTo(x, 0);
      ctx.lineTo(x + h * 0.7, h);
      ctx.stroke();
    }

    // Instructional typography printed directly on the foil
    ctx.fillStyle = '#5c3442';
    ctx.font = '600 16px "Plus Jakarta Sans", sans-serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText('Scratch here with mouse or finger', w / 2, h / 2 - 10);
    ctx.font = '400 12px "DM Mono", monospace';
    ctx.fillStyle = '#7e4d5e';
    ctx.fillText('25 January Surprise · Zehra', w / 2, h / 2 + 16);

    completedRef.current = false;
    setRevealed(false);
  }, []);

  useEffect(() => {
    paintFoil();
  }, [paintFoil]);

  const checkProgress = () => {
    if (completedRef.current) return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const img = ctx.getImageData(0, 0, canvas.width, canvas.height).data;
    let cleared = 0;
    const step = 32;
    let total = 0;
    for (let i = 3; i < img.length; i += 4 * step) {
      total++;
      if (img[i] < 128) cleared++;
    }

    if (total > 0 && cleared / total > 0.42) {
      completedRef.current = true;
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      setRevealed(true);
      onComplete();
    }
  };

  const scratchAt = (clientX: number, clientY: number) => {
    const canvas = canvasRef.current;
    if (!canvas || completedRef.current) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const rect = canvas.getBoundingClientRect();
    const x = ((clientX - rect.left) / rect.width) * canvas.width;
    const y = ((clientY - rect.top) / rect.height) * canvas.height;

    ctx.globalCompositeOperation = 'destination-out';
    ctx.beginPath();
    ctx.arc(x, y, 24, 0, Math.PI * 2);
    ctx.fill();
  };

  const revealAll = () => {
    const canvas = canvasRef.current;
    if (canvas) {
      const ctx = canvas.getContext('2d');
      ctx?.clearRect(0, 0, canvas.width, canvas.height);
    }
    if (!completedRef.current) {
      completedRef.current = true;
      setRevealed(true);
      onComplete();
    }
  };

  return (
    <div className="bg-white border border-[#eedde3] rounded-xl p-6 sm:p-8">
      <div className="flex flex-wrap items-end justify-between gap-4 mb-5">
        <div>
          <p className="text-xs text-[#6b5660] mb-1">Hidden Birthday Foil Card</p>
          <h3 className="font-display text-2xl sm:text-3xl text-[#2a1f24] tracking-tight">
            Scratch to reveal your secret message
          </h3>
        </div>
        <div className="flex items-center gap-2">
          {!revealed && (
            <button
              type="button"
              onClick={revealAll}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-[#d93868] text-white text-xs font-medium hover:bg-[#b82954] transition-colors cursor-pointer whitespace-nowrap shrink-0"
            >
              <Sparkles className="w-3.5 h-3.5" />
              Reveal Now
            </button>
          )}
          <button
            type="button"
            onClick={paintFoil}
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg border border-[#eedde3] text-[#2a1f24] text-xs font-medium hover:bg-[#fff4f6] transition-colors cursor-pointer whitespace-nowrap shrink-0"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            Reset Foil
          </button>
        </div>
      </div>

      <div className="relative rounded-xl border border-[#e7c9d4] overflow-hidden min-h-[210px] bg-[#fff4f6] paper-grid select-none">
        {/* Revealed Message Underneath */}
        <div className="absolute inset-0 flex flex-col items-center justify-center text-center px-6 py-8">
          <p className="font-mono text-xs text-[#b82954] mb-2">Secret Note Unlocked</p>
          <p className="font-display text-2xl sm:text-3xl text-[#2a1f24] max-w-xl leading-snug">
            “No matter how many birthdays pass, you are stuck with me as your loudest fan and safest friend, Zehra.”
          </p>
          <p className="text-sm text-[#6b5660] mt-3">
            Happy 25th January — thank you for being my best friend.
          </p>
        </div>

        {/* Scratchable Foil Layer */}
        <canvas
          ref={canvasRef}
          className={`relative z-10 w-full h-[210px] block touch-none transition-opacity duration-300 ${
            revealed ? 'opacity-0 pointer-events-none' : 'opacity-100 cursor-crosshair'
          }`}
          onPointerDown={(e) => {
            drawingRef.current = true;
            e.currentTarget.setPointerCapture(e.pointerId);
            scratchAt(e.clientX, e.clientY);
          }}
          onPointerMove={(e) => {
            if (!drawingRef.current) return;
            scratchAt(e.clientX, e.clientY);
          }}
          onPointerUp={() => {
            drawingRef.current = false;
            checkProgress();
          }}
          onPointerCancel={() => {
            drawingRef.current = false;
            checkProgress();
          }}
          aria-label="Scratch off foil card to reveal hidden birthday message"
        />
      </div>
    </div>
  );
}
