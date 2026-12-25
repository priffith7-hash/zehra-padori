import { useEffect } from 'react';
import { X } from 'lucide-react';
import type { OpenWhenEnvelope, ScrapbookPhoto } from '../data/zehraData';

interface EnvelopeModalProps {
  envelope: OpenWhenEnvelope | null;
  onClose: () => void;
}

export function EnvelopeModal({ envelope, onClose }: EnvelopeModalProps) {
  useEffect(() => {
    if (!envelope) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [envelope, onClose]);

  if (!envelope) return null;

  return (
    <div
      className="fixed inset-0 z-50 bg-[#2a1f24]/45 backdrop-blur-[2px] flex items-center justify-center p-4"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-labelledby="envelope-modal-title"
    >
      <div
        className="crisp-settle relative w-full max-w-lg bg-[#fffcfa] border border-[#eedde3] rounded-xl p-7 sm:p-9 shadow-xl max-h-[88vh] overflow-y-auto"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Close letter"
          className="absolute top-5 right-5 w-9 h-9 rounded-lg border border-[#eedde3] bg-white flex items-center justify-center text-[#6b5660] hover:text-[#2a1f24] hover:bg-[#fff4f6] transition-colors cursor-pointer"
        >
          <X className="w-4 h-4" />
        </button>

        <p className="text-xs text-[#6b5660] mb-1">
          Open when: {envelope.title} · {envelope.subtitle}
        </p>
        <h3
          id="envelope-modal-title"
          className="font-display text-2xl sm:text-3xl text-[#2a1f24] pr-10 mb-5"
        >
          {envelope.greeting}
        </h3>

        <div className="space-y-4 text-[15px] leading-relaxed text-[#3e2f36]">
          {envelope.body.map((paragraph, idx) => (
            <p key={idx}>{paragraph}</p>
          ))}
        </div>

        <div className="mt-7 pt-5 border-t border-[#eedde3] flex items-center justify-between gap-4">
          <p className="font-display italic text-base text-[#b82954]">
            — {envelope.signOff}
          </p>
          <button
            type="button"
            onClick={onClose}
            className="px-4 py-2 rounded-lg bg-[#2a1f24] text-white text-xs font-medium hover:bg-[#3f3037] transition-colors cursor-pointer whitespace-nowrap shrink-0"
          >
            Keep Safe
          </button>
        </div>
      </div>
    </div>
  );
}

interface PhotoLightboxProps {
  photo: ScrapbookPhoto | null;
  onClose: () => void;
}

export function PhotoLightbox({ photo, onClose }: PhotoLightboxProps) {
  useEffect(() => {
    if (!photo) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [photo, onClose]);

  if (!photo) return null;

  return (
    <div
      className="fixed inset-0 z-50 bg-[#2a1f24]/65 backdrop-blur-[2px] flex items-center justify-center p-4"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label={photo.title}
    >
      <div
        className="crisp-settle relative w-full max-w-2xl bg-white border border-[#eedde3] rounded-xl overflow-hidden shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Close photo"
          className="absolute top-4 right-4 z-10 w-9 h-9 rounded-lg bg-white/95 border border-[#eedde3] flex items-center justify-center text-[#2a1f24] hover:bg-[#fff4f6] transition-colors cursor-pointer"
        >
          <X className="w-4 h-4" />
        </button>

        <div className="aspect-[4/3] w-full bg-[#fff4f6]">
          <img
            src={photo.src}
            alt={photo.title}
            referrerPolicy="no-referrer"
            className="w-full h-full object-cover"
          />
        </div>
        <div className="p-6">
          <p className="text-xs text-[#6b5660] mb-1">{photo.dateLabel}</p>
          <h3 className="font-display text-2xl text-[#2a1f24]">{photo.title}</h3>
          <p className="text-sm leading-relaxed text-[#4f3d45] mt-2">{photo.caption}</p>
        </div>
      </div>
    </div>
  );
}
