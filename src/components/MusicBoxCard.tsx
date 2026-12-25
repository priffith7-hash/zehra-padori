import { useEffect, useRef, useState } from 'react';
import { Music, Pause, Play } from 'lucide-react';
import {
  COZY_CHIME_MELODY,
  HAPPY_BIRTHDAY_MELODY,
  MusicBoxPlayer,
} from '../utils/musicBox';

type TrackId = 'birthday' | 'lullaby';

const TRACKS: { id: TrackId; title: string; meta: string; bpm: number }[] = [
  {
    id: 'birthday',
    title: 'Happy Birthday Music Box',
    meta: 'Sweet bell chimes · For Zehra',
    bpm: 112,
  },
  {
    id: 'lullaby',
    title: 'Calm January Chimes',
    meta: 'Gentle lullaby · Soft mood',
    bpm: 88,
  },
];

export function MusicBoxCard() {
  const playerRef = useRef<MusicBoxPlayer | null>(null);
  const [selected, setSelected] = useState<TrackId>('birthday');
  const [playing, setPlaying] = useState(false);

  useEffect(() => {
    playerRef.current = new MusicBoxPlayer();
    return () => {
      playerRef.current?.stop();
    };
  }, []);

  const togglePlay = (trackId: TrackId = selected) => {
    const player = playerRef.current;
    if (!player) return;

    if (playing && trackId === selected) {
      player.stop();
      setPlaying(false);
      return;
    }

    setSelected(trackId);
    setPlaying(true);
    const track = TRACKS.find((t) => t.id === trackId) ?? TRACKS[0];
    const melody = trackId === 'birthday' ? HAPPY_BIRTHDAY_MELODY : COZY_CHIME_MELODY;
    player.play(melody, track.bpm, () => setPlaying(false));
  };

  const currentTrack = TRACKS.find((t) => t.id === selected) ?? TRACKS[0];

  return (
    <div className="bg-[#f4f8ff] border border-[#d8e4f5] rounded-xl p-6 flex flex-col justify-between h-full">
      <div>
        <div className="flex items-center justify-between gap-2 mb-3">
          <span className="text-xs text-[#4b5d7a]">Birthday Music Box</span>
          <Music className="w-4 h-4 text-[#3b6cb7]" />
        </div>
        <h3 className="font-display text-xl text-[#2a1f24] leading-snug">
          {currentTrack.title}
        </h3>
        <p className="text-xs text-[#54647d] mt-1">{currentTrack.meta}</p>
      </div>

      {/* Track Selector */}
      <div className="mt-5 flex items-center gap-1 p-1 bg-white border border-[#d8e4f5] rounded-lg">
        {TRACKS.map((t) => (
          <button
            key={t.id}
            type="button"
            onClick={() => togglePlay(t.id)}
            className={`flex-1 py-1.5 px-2 rounded-md text-xs font-medium transition-colors cursor-pointer whitespace-nowrap truncate ${
              selected === t.id
                ? 'bg-[#e9f1fe] text-[#1f4d91]'
                : 'text-[#54647d] hover:text-[#2a1f24]'
            }`}
          >
            {t.id === 'birthday' ? 'Birthday Tune' : 'Soft Chime'}
          </button>
        ))}
      </div>

      {/* Player Control & Gentle Visualizer */}
      <div className="mt-4 flex items-center justify-between gap-4 pt-4 border-t border-[#d8e4f5]">
        <button
          type="button"
          onClick={() => togglePlay(selected)}
          className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-[#2a1f24] text-white text-xs font-medium hover:bg-[#3f3037] transition-colors cursor-pointer whitespace-nowrap shrink-0"
        >
          {playing ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
          {playing ? 'Stop Chime' : 'Play Tune'}
        </button>

        <div className="flex items-end gap-1 h-6" aria-hidden="true">
          {[0.1, 0.25, 0.05, 0.35, 0.2, 0.15].map((delay, idx) => (
            <span
              key={idx}
              className={`w-1 rounded-full bg-[#3b6cb7] h-5 transition-opacity ${
                playing ? 'eq-bar opacity-90' : 'opacity-25 scale-y-[0.25]'
              }`}
              style={{ animationDelay: `${delay}s` }}
            />
          ))}
        </div>
      </div>
    </div>
  );
}
