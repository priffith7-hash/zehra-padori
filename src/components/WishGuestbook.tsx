import { useEffect, useState } from 'react';
import { Send, Trash2 } from 'lucide-react';
import { DEFAULT_WISHES, type DefaultWish } from '../data/zehraData';

const STORAGE_KEY = 'zehra_birthday_wishes_v1';
const MOODS = ['Happy', 'Grateful', 'Touched', 'Hungry for Cake', 'Feeling Cute'];

interface WishGuestbookProps {
  onWishSaved: () => void;
}

export function WishGuestbook({ onWishSaved }: WishGuestbookProps) {
  const [wishes, setWishes] = useState<DefaultWish[]>(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (Array.isArray(parsed) && parsed.length > 0) return parsed;
      }
    } catch {
      // ignore storage errors
    }
    return DEFAULT_WISHES;
  });

  const [text, setText] = useState('');
  const [mood, setMood] = useState(MOODS[0]);
  const [error, setError] = useState('');

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(wishes));
    } catch {
      // ignore storage errors
    }
  }, [wishes]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const cleaned = text.trim();
    if (!cleaned) {
      setError('Write a little birthday wish or note first.');
      return;
    }
    setError('');
    const newWish: DefaultWish = {
      id: `w-${Date.now()}`,
      text: cleaned,
      mood,
      createdAt: new Date().toLocaleDateString('en-GB', {
        day: 'numeric',
        month: 'short',
        year: 'numeric',
      }),
    };
    setWishes((prev) => [newWish, ...prev]);
    setText('');
    onWishSaved();
  };

  const removeWish = (id: string) => {
    setWishes((prev) => prev.filter((w) => w.id !== id));
  };

  return (
    <div className="bg-white border border-[#eedde3] rounded-xl p-6 sm:p-8 lg:p-10 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10">
      {/* Form */}
      <form onSubmit={handleSubmit} className="lg:col-span-5 flex flex-col gap-4">
        <div>
          <p className="text-xs text-[#6b5660] mb-1">25 January Time Capsule</p>
          <h3 className="font-display text-2xl sm:text-3xl text-[#2a1f24] tracking-tight">
            Write a birthday wish or note back
          </h3>
          <p className="text-sm text-[#6b5660] mt-2 leading-relaxed">
            Save a wish for your next year or leave a tiny reply right here on your birthday page.
          </p>
        </div>

        <div>
          <label htmlFor="wish-input" className="block text-xs font-medium text-[#2a1f24] mb-1.5">
            Your wish or message
          </label>
          <textarea
            id="wish-input"
            rows={4}
            maxLength={320}
            value={text}
            onChange={(e) => {
              setText(e.target.value);
              if (error) setError('');
            }}
            placeholder="This year I wish for..."
            className="w-full rounded-lg border border-[#e7d1d9] bg-[#fffcfa] px-3.5 py-2.5 text-sm text-[#2a1f24] placeholder:text-[#9c848f] focus:border-[#d93868] focus:bg-white transition-colors resize-none"
          />
          <div className="mt-1 flex items-center justify-between text-xs">
            <span className="text-[#b82954]">{error}</span>
            <span className="font-mono text-[#6b5660] tabular-nums">{text.length}/320</span>
          </div>
        </div>

        <div>
          <p className="text-xs font-medium text-[#2a1f24] mb-2">Current birthday mood</p>
          <div className="flex flex-wrap gap-1.5">
            {MOODS.map((m) => (
              <button
                key={m}
                type="button"
                onClick={() => setMood(m)}
                className={`px-3 py-1.5 rounded-lg text-xs font-medium border transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                  mood === m
                    ? 'bg-[#fff4f6] border-[#d93868] text-[#9e1d45]'
                    : 'bg-white border-[#eedde3] text-[#6b5660] hover:text-[#2a1f24]'
                }`}
              >
                {m}
              </button>
            ))}
          </div>
        </div>

        <button
          type="submit"
          className="mt-1 inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-lg bg-[#d93868] text-white text-sm font-medium hover:bg-[#b82954] transition-colors cursor-pointer self-start whitespace-nowrap shrink-0"
        >
          <Send className="w-4 h-4" />
          Save Wish
        </button>
      </form>

      {/* Saved Notes List */}
      <div className="lg:col-span-7 flex flex-col">
        <div className="flex items-center justify-between pb-3 mb-4 border-b border-[#eedde3]">
          <span className="text-xs font-medium text-[#2a1f24]">Saved Wishes</span>
          <span className="font-mono text-xs text-[#6b5660] tabular-nums">
            {wishes.length} {wishes.length === 1 ? 'note' : 'notes'}
          </span>
        </div>

        {wishes.length === 0 ? (
          <div className="flex-1 rounded-xl border border-dashed border-[#e7d1d9] bg-[#fffcfa] p-8 text-center flex flex-col items-center justify-center">
            <p className="font-display text-lg text-[#2a1f24]">No wishes saved yet</p>
            <p className="text-xs text-[#6b5660] mt-1">
              Write your first 25 January wish on the left.
            </p>
          </div>
        ) : (
          <div className="space-y-3 max-h-[360px] overflow-y-auto pr-1">
            {wishes.map((item) => (
              <div
                key={item.id}
                className="crisp-settle rounded-xl border border-[#eedde3] bg-[#fffcfa] p-5 flex items-start justify-between gap-4"
              >
                <div className="min-w-0">
                  <p className="text-xs text-[#6b5660] mb-1.5">
                    {item.mood} · {item.createdAt}
                  </p>
                  <p className="text-[15px] leading-relaxed text-[#2a1f24] break-words">
                    {item.text}
                  </p>
                </div>
                {item.id !== 'seed-1' && (
                  <button
                    type="button"
                    onClick={() => removeWish(item.id)}
                    aria-label="Delete saved wish"
                    className="p-2 rounded-lg text-[#8c737f] hover:text-[#b82954] hover:bg-[#fff4f6] transition-colors cursor-pointer shrink-0"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                )}
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
