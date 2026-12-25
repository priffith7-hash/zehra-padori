/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useEffect, useMemo, useRef, useState } from 'react';
import {
  ArrowRight,
  Gift,
  Heart,
  Mail,
  PartyPopper,
} from 'lucide-react';
import {
  BOUQUET_FLOWERS,
  ENVELOPES,
  MEDIA,
  REASONS,
  SCRAPBOOK_PHOTOS,
  type OpenWhenEnvelope,
  type ReasonCategory,
  type ScrapbookPhoto,
} from './data/zehraData';
import { ConfettiCanvas } from './components/ConfettiCanvas';
import { CountdownStrip } from './components/CountdownStrip';
import { BirthdayCakeWidget } from './components/BirthdayCakeWidget';
import { WishJarCard } from './components/WishJarCard';
import { MusicBoxCard } from './components/MusicBoxCard';
import { ScratchCard } from './components/ScratchCard';
import { EnvelopeModal, PhotoLightbox } from './components/OpenWhenModal';
import { WishGuestbook } from './components/WishGuestbook';
import { MusicBoxPlayer } from './utils/musicBox';

const CATEGORIES: ReasonCategory[] = ['All', 'Kindness', 'Daily Magic', 'Real One', 'For You'];

const TONE_CLASSES = {
  blush: 'bg-[#fff4f6] border-[#f2d5de]',
  butter: 'bg-[#fffbeb] border-[#f0e0b2]',
  mint: 'bg-[#f2faf6] border-[#cde7da]',
  skywash: 'bg-[#f4f8ff] border-[#d3e1f7]',
} as const;

export default function App() {
  const [burstKey, setBurstKey] = useState(0);
  const [activeCategory, setActiveCategory] = useState<ReasonCategory>('All');
  const [activeFlowerId, setActiveFlowerId] = useState(BOUQUET_FLOWERS[0].id);
  const [openEnvelope, setOpenEnvelope] = useState<OpenWhenEnvelope | null>(null);
  const [lightboxPhoto, setLightboxPhoto] = useState<ScrapbookPhoto | null>(null);
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});
  const sparkleRef = useRef<MusicBoxPlayer | null>(null);

  useEffect(() => {
    sparkleRef.current = new MusicBoxPlayer();
    return () => {
      sparkleRef.current?.stop();
    };
  }, []);

  const triggerCelebration = () => {
    setBurstKey((k) => k + 1);
    sparkleRef.current?.playSparkleChime();
  };

  const filteredReasons = useMemo(() => {
    if (activeCategory === 'All') return REASONS;
    return REASONS.filter((r) => r.category === activeCategory);
  }, [activeCategory]);

  const activeFlower =
    BOUQUET_FLOWERS.find((f) => f.id === activeFlowerId) ?? BOUQUET_FLOWERS[0];

  const markImgError = (key: string) => {
    setFailedImages((prev) => ({ ...prev, [key]: true }));
  };

  const ribbonItems = [
    'Happy Birthday Zehra',
    '25 January',
    'My Best & Only Real Friend',
    'Brighter Days Ahead',
    'Always Grateful For You',
    'Make a Wish',
  ];

  return (
    <div className="min-h-screen bg-[#fffcfa] text-[#2a1f24] flex flex-col">
      <ConfettiCanvas burstKey={burstKey} />

      {/* Top Navigation Bar — strict 3-zone contract */}
      <header className="sticky top-0 z-40 bg-[#fffcfa]/95 backdrop-blur-sm border-b border-[#eedde3]">
        <div className="max-w-[1200px] mx-auto px-5 sm:px-8 h-16 flex items-center justify-between gap-8">
          <a
            href="#top"
            className="font-display text-xl font-semibold tracking-tight text-[#2a1f24] whitespace-nowrap shrink-0"
          >
            For Zehra
          </a>

          <nav className="hidden md:flex items-center gap-7 text-sm font-medium text-[#6b5660]">
            <a href="#interactive" className="hover:text-[#2a1f24] transition-colors whitespace-nowrap shrink-0">
              Cake
            </a>
            <a href="#gallery" className="hover:text-[#2a1f24] transition-colors whitespace-nowrap shrink-0">
              Gallery
            </a>
            <a href="#reasons" className="hover:text-[#2a1f24] transition-colors whitespace-nowrap shrink-0">
              Reasons
            </a>
            <a href="#letter" className="hover:text-[#2a1f24] transition-colors whitespace-nowrap shrink-0">
              Letter
            </a>
          </nav>

          <button
            type="button"
            onClick={triggerCelebration}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-[#d93868] text-white text-xs sm:text-sm font-medium hover:bg-[#b82954] transition-colors cursor-pointer whitespace-nowrap shrink-0"
          >
            <PartyPopper className="w-4 h-4" />
            Celebrate
          </button>
        </div>
      </header>

      <main id="top" className="flex-1">
        {/* Hero Split Section */}
        <section className="max-w-[1200px] mx-auto px-5 sm:px-8 pt-10 sm:pt-14 pb-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-stretch">
            {/* Left Typographic Hero */}
            <div className="lg:col-span-6 bg-white border border-[#eedde3] rounded-xl p-7 sm:p-10 lg:p-12 flex flex-col justify-between">
              <div>
                <p className="text-xs sm:text-sm text-[#6b5660] mb-4">
                  25 January · Birthday Keepsake · For my best friend
                </p>
                <h1 className="font-display text-[clamp(2.5rem,4.5vw,4rem)] leading-[1.06] tracking-tight text-[#2a1f24] mb-5">
                  Happy Birthday, <span className="text-[#d93868] italic font-normal">Zehra</span>
                </h1>
                <p className="text-[15px] sm:text-base leading-relaxed text-[#523f48] max-w-[46ch]">
                  You are genuinely the sweetest, brightest, and only real friend I have ever had.
                  Out of everyone in the world, you chose to stay, check in on me, and care about my
                  heart—so I filled this entire bright little corner of the internet just for you.
                </p>
              </div>

              <div className="mt-8 pt-6 border-t border-[#f3e4e9] flex flex-wrap items-center gap-4">
                <a
                  href="#interactive"
                  onClick={() => setBurstKey((k) => k + 1)}
                  className="inline-flex items-center gap-2 px-5 py-3 rounded-lg bg-[#d93868] text-white text-sm font-medium hover:bg-[#b82954] transition-colors whitespace-nowrap shrink-0"
                >
                  Blow Out the Candles
                  <ArrowRight className="w-4 h-4" />
                </a>
                <a
                  href="#letter"
                  className="inline-flex items-center gap-1.5 px-4 py-3 rounded-lg border border-[#eedde3] text-sm font-medium text-[#2a1f24] hover:bg-[#fff4f6] transition-colors whitespace-nowrap shrink-0"
                >
                  Read My Letter
                </a>
              </div>
            </div>

            {/* Right Bright Editorial Cake Photo */}
            <div className="lg:col-span-6 rounded-xl overflow-hidden border border-[#eedde3] bg-[#fff4f6] min-h-[320px] lg:min-h-0 relative">
              {!failedImages.hero ? (
                <img
                  src={MEDIA.heroCake}
                  alt="Bright sunlit strawberry cream birthday cake with pastel pink candles and daisies for Zehra"
                  referrerPolicy="no-referrer"
                  onError={() => markImgError('hero')}
                  className="w-full h-full object-cover"
                />
              ) : (
                <div className="w-full h-full flex flex-col items-center justify-center p-10 text-center bg-[#fff4f6]">
                  <Gift className="w-10 h-10 text-[#d93868] mb-3" />
                  <p className="font-display text-2xl text-[#2a1f24]">Happy 25th January, Zehra</p>
                </div>
              )}
              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#2a1f24]/75 via-[#2a1f24]/30 to-transparent p-5 sm:p-6">
                <p className="text-xs text-white/85">25 January Edition</p>
                <p className="font-display text-lg sm:text-xl text-white mt-0.5">
                  Strawberry cream, morning sunlight & all the good wishes.
                </p>
              </div>
            </div>
          </div>

          {/* Full-width 4-column Live Countdown Strip */}
          <div className="mt-6">
            <CountdownStrip />
          </div>
        </section>

        {/* Quiet Animated Ribbon Divider */}
        <div className="ribbon-wrap overflow-hidden border-y border-[#eedde3] bg-[#fff4f6] py-3 my-4" aria-hidden="true">
          <div className="ribbon-track">
            {[...ribbonItems, ...ribbonItems, ...ribbonItems, ...ribbonItems].map((phrase, idx) => (
              <span
                key={idx}
                className="text-xs font-medium text-[#7d4f60] px-5 whitespace-nowrap flex items-center gap-5"
              >
                <span>{phrase}</span>
                <span className="text-[#d93868]">·</span>
              </span>
            ))}
          </div>
        </div>

        {/* Rich Interactive Bento Grid ("Bhara Bhara" Cute Experiences) */}
        <section id="interactive" className="max-w-[1200px] mx-auto px-5 sm:px-8 py-14 sm:py-16">
          <div className="flex flex-wrap items-end justify-between gap-4 mb-8">
            <div>
              <p className="text-xs text-[#6b5660] mb-1.5">01. Interactive Birthday Corner</p>
              <h2 className="font-display text-3xl sm:text-4xl text-[#2a1f24] tracking-tight">
                Little cute things packed for today
              </h2>
            </div>
            <p className="text-sm text-[#6b5660] max-w-md">
              Blow out the candles, pull notes from the jar, play the music box, pick flowers, or open sealed letters.
            </p>
          </div>

          {/* Row 1: Cake + Wish Jar */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 mb-6">
            <div className="lg:col-span-7">
              <BirthdayCakeWidget onAllOut={triggerCelebration} />
            </div>
            <div className="lg:col-span-5">
              <WishJarCard />
            </div>
          </div>

          {/* Row 2: Bouquet Picker + Open When Envelopes + Music Box */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-6">
            {/* Interactive Flower Bouquet */}
            <div className="lg:col-span-4 bg-white border border-[#eedde3] rounded-xl overflow-hidden flex flex-col">
              <div className="aspect-[4/3] w-full bg-[#fff4f6] overflow-hidden">
                {!failedImages.bouquet ? (
                  <img
                    src={MEDIA.bouquet}
                    alt="Hand-tied bouquet of pastel pink tulips, chamomile daisies, and cream roses"
                    referrerPolicy="no-referrer"
                    onError={() => markImgError('bouquet')}
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <div className="w-full h-full flex items-center justify-center text-[#d93868]">
                    <Heart className="w-8 h-8" />
                  </div>
                )}
              </div>
              <div className="p-6 flex flex-col flex-1 justify-between">
                <div>
                  <p className="text-xs text-[#6b5660] mb-1">Tap a bloom</p>
                  <h3 className="font-display text-xl text-[#2a1f24] mb-3">
                    A bouquet that never fades
                  </h3>
                  <div className="grid grid-cols-2 gap-1.5 mb-3">
                    {BOUQUET_FLOWERS.map((flower) => (
                      <button
                        key={flower.id}
                        type="button"
                        onClick={() => setActiveFlowerId(flower.id)}
                        className={`px-2.5 py-1.5 rounded-lg text-xs font-medium border text-left transition-colors cursor-pointer truncate ${
                          activeFlowerId === flower.id
                            ? 'bg-[#fff4f6] border-[#d93868] text-[#9e1d45]'
                            : 'bg-[#fffcfa] border-[#eedde3] text-[#6b5660] hover:text-[#2a1f24]'
                        }`}
                      >
                        {flower.name}
                      </button>
                    ))}
                  </div>
                </div>
                <div className="pt-3 border-t border-[#f2e2e7]">
                  <p className="text-xs font-medium text-[#b82954] mb-1">{activeFlower.meaning}</p>
                  <p className="text-xs leading-relaxed text-[#523f48]">{activeFlower.note}</p>
                </div>
              </div>
            </div>

            {/* Open When Sealed Envelopes */}
            <div className="lg:col-span-4 bg-[#f2faf6] border border-[#cde7da] rounded-xl p-6 flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between gap-2 mb-3">
                  <span className="text-xs text-[#3e6b56]">Open When Letters</span>
                  <Mail className="w-4 h-4 text-[#267c57]" />
                </div>
                <h3 className="font-display text-xl text-[#2a1f24] mb-1">
                  Four envelopes to open anytime
                </h3>
                <p className="text-xs text-[#4f6d5f] mb-4">
                  Click any envelope to break the seal and read its note.
                </p>

                <div className="space-y-2.5">
                  {ENVELOPES.map((env) => (
                    <button
                      key={env.id}
                      type="button"
                      onClick={() => {
                        setOpenEnvelope(env);
                        sparkleRef.current?.playSparkleChime();
                      }}
                      className="w-full bg-white border border-[#cde7da] rounded-lg px-4 py-3 flex items-center justify-between gap-3 text-left hover:border-[#267c57] transition-colors cursor-pointer group"
                    >
                      <div className="min-w-0">
                        <p className="text-sm font-medium text-[#2a1f24] truncate">
                          {env.title}
                        </p>
                        <p className="text-xs text-[#5d7368] truncate">{env.subtitle}</p>
                      </div>
                      <span
                        className="w-7 h-7 rounded-full shrink-0 flex items-center justify-center text-white transition-transform group-hover:scale-105"
                        style={{ backgroundColor: env.sealColor }}
                        aria-hidden="true"
                      >
                        <Heart className="w-3.5 h-3.5 fill-current" />
                      </span>
                    </button>
                  ))}
                </div>
              </div>
              <p className="text-xs text-[#4f6d5f] mt-4 pt-3 border-t border-[#cde7da]">
                Press Esc or click outside to close any letter.
              </p>
            </div>

            {/* Sparkling Music Box Card */}
            <div className="md:col-span-2 lg:col-span-4">
              <MusicBoxCard />
            </div>
          </div>
        </section>

        {/* Bright Scrapbook Polaroid Gallery */}
        <section id="gallery" className="max-w-[1200px] mx-auto px-5 sm:px-8 py-10 sm:py-14">
          <div className="flex flex-wrap items-end justify-between gap-4 mb-8">
            <div>
              <p className="text-xs text-[#6b5660] mb-1.5">02. Bright Moodboard</p>
              <h2 className="font-display text-3xl sm:text-4xl text-[#2a1f24] tracking-tight">
                A postcard gallery for your day
              </h2>
            </div>
            <p className="text-sm text-[#6b5660]">Click any photo to view it full size.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {SCRAPBOOK_PHOTOS.map((photo) => (
              <button
                key={photo.id}
                type="button"
                onClick={() => setLightboxPhoto(photo)}
                className="group text-left bg-white border border-[#eedde3] rounded-xl p-3.5 hover:border-[#d93868]/60 transition-colors cursor-pointer flex flex-col"
              >
                <div className="aspect-[4/3] w-full rounded-lg overflow-hidden bg-[#fff4f6] mb-4">
                  {!failedImages[photo.id] ? (
                    <img
                      src={photo.src}
                      alt={photo.title}
                      referrerPolicy="no-referrer"
                      onError={() => markImgError(photo.id)}
                      className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                    />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center text-[#d93868]">
                      <Gift className="w-7 h-7" />
                    </div>
                  )}
                </div>
                <div className="px-1 pb-1">
                  <p className="text-xs text-[#6b5660] mb-1">{photo.dateLabel}</p>
                  <h3 className="font-display text-xl text-[#2a1f24] mb-1">{photo.title}</h3>
                  <p className="text-xs leading-relaxed text-[#5e4a53]">{photo.caption}</p>
                </div>
              </button>
            ))}
          </div>
        </section>

        {/* Filterable 12 Reasons Wall */}
        <section id="reasons" className="max-w-[1200px] mx-auto px-5 sm:px-8 py-14 sm:py-16">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-8">
            <div>
              <p className="text-xs text-[#6b5660] mb-1.5">03. Why You Are Irreplaceable</p>
              <h2 className="font-display text-3xl sm:text-4xl text-[#2a1f24] tracking-tight">
                12 reasons I’m lucky to know you
              </h2>
            </div>

            {/* Interactive Segmented Filter Tabs */}
            <div className="flex flex-wrap items-center gap-1 p-1 bg-white border border-[#eedde3] rounded-lg">
              {CATEGORIES.map((cat) => (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setActiveCategory(cat)}
                  className={`px-3 py-1.5 rounded-md text-xs font-medium transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                    activeCategory === cat
                      ? 'bg-[#d93868] text-white'
                      : 'text-[#6b5660] hover:text-[#2a1f24] hover:bg-[#fff4f6]'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {filteredReasons.map((reason) => (
              <article
                key={reason.id}
                className={`border rounded-xl p-6 flex flex-col justify-between transition-transform duration-150 hover:-translate-y-0.5 ${
                  TONE_CLASSES[reason.tone]
                }`}
              >
                <div>
                  <p className="text-xs text-[#6b5660] mb-3 font-mono tabular-nums">
                    {reason.index} · {reason.category}
                  </p>
                  <h3 className="font-display text-xl text-[#2a1f24] mb-2 leading-snug">
                    {reason.title}
                  </h3>
                  <p className="text-sm leading-relaxed text-[#4f3d45]">{reason.note}</p>
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* Scratch-Off Foil Surprise Card */}
        <section className="max-w-[1200px] mx-auto px-5 sm:px-8 py-6">
          <ScratchCard onComplete={triggerCelebration} />
        </section>

        {/* Full Heartfelt Letter */}
        <section id="letter" className="max-w-[1200px] mx-auto px-5 sm:px-8 py-12 sm:py-16">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
            <div className="lg:col-span-4 rounded-xl overflow-hidden border border-[#eedde3] bg-white flex flex-col">
              <div className="aspect-square w-full bg-[#fffcfa]">
                {!failedImages.giftBox ? (
                  <img
                    src={MEDIA.giftBox}
                    alt="Ivory birthday gift box tied cleanly with a strawberry-rose satin ribbon bow"
                    referrerPolicy="no-referrer"
                    onError={() => markImgError('giftBox')}
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <div className="w-full h-full flex items-center justify-center bg-[#fff4f6] text-[#d93868]">
                    <Gift className="w-10 h-10" />
                  </div>
                )}
              </div>
              <div className="p-6 flex-1 flex flex-col justify-between bg-[#fff4f6] border-t border-[#f2d5de]">
                <div>
                  <p className="text-xs text-[#7d4f60] mb-1">Wrapped with gratitude</p>
                  <p className="font-display text-xl text-[#2a1f24] leading-snug">
                    A little birthday keepsake made to stay bright every time you open it.
                  </p>
                </div>
                <p className="text-xs text-[#7d4f60] mt-5 pt-4 border-t border-[#eccad6]">
                  25 January · Saved just for Zehra
                </p>
              </div>
            </div>

            <div className="lg:col-span-8 bg-white border border-[#eedde3] rounded-xl p-7 sm:p-10 lg:p-12 flex flex-col justify-between">
              <div>
                <p className="text-xs text-[#6b5660] mb-2">04. From Your Best Friend · 25 January</p>
                <h2 className="font-display text-3xl sm:text-4xl text-[#2a1f24] mb-6 tracking-tight">
                  Dear Zehra,
                </h2>

                <div className="space-y-4 text-[15px] sm:text-base leading-[1.75] text-[#3d2d34] max-w-[66ch]">
                  <p>
                    Happy Birthday! I spent a lot of time thinking about how to make 25 January feel
                    even half as bright as the energy you bring into my life.
                  </p>
                  <p>
                    To be completely honest, I still sometimes wonder how I got this lucky. You are
                    so sweet, genuinely kind, and cute inside and out—and yet you chose to become my
                    best friend. You never cared about appearances or shallow things; you actually
                    think about me, check in on me, and stay when most people would have drifted away.
                  </p>
                  <p>
                    Being my only real friend means more to me than I usually know how to say out loud.
                    You make bad days feel smaller and good days feel twice as happy.
                  </p>
                  <p>
                    For this new year of your life, I wish you soft mornings, honest people around you,
                    zero heavy nights, big smiles, good health, and every single quiet dream coming true
                    one by one. Keep being your lovely, caring self—and never forget that someone is
                    always grateful you were born.
                  </p>
                </div>
              </div>

              <div className="mt-8 pt-6 border-t border-[#eedde3] flex flex-wrap items-center justify-between gap-4">
                <div>
                  <p className="font-display italic text-xl text-[#b82954]">
                    Always grateful to have you,
                  </p>
                  <p className="text-xs text-[#6b5660] mt-1">
                    Your best friend · Made especially for 25 January
                  </p>
                </div>
                <button
                  type="button"
                  onClick={triggerCelebration}
                  className="px-4 py-2 rounded-lg border border-[#eedde3] text-xs font-medium text-[#2a1f24] hover:bg-[#fff4f6] transition-colors cursor-pointer whitespace-nowrap shrink-0"
                >
                  Pop Confetti Again
                </button>
              </div>
            </div>
          </div>
        </section>

        {/* Wish Time Capsule Guestbook */}
        <section className="max-w-[1200px] mx-auto px-5 sm:px-8 pt-6 pb-20">
          <WishGuestbook onWishSaved={triggerCelebration} />
        </section>
      </main>

      {/* Quiet Editorial Footer */}
      <footer className="border-t border-[#eedde3] bg-white">
        <div className="max-w-[1200px] mx-auto px-5 sm:px-8 py-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-3 text-sm">
            <span className="font-display font-semibold text-[#2a1f24]">For Zehra</span>
            <span className="text-[#c7b0b9]" aria-hidden="true">·</span>
            <span className="text-xs text-[#6b5660]">25 January Birthday Keepsake</span>
          </div>
          <div className="flex items-center gap-6 text-xs text-[#6b5660]">
            <a href="#interactive" className="hover:text-[#2a1f24] transition-colors whitespace-nowrap">
              Cake
            </a>
            <a href="#reasons" className="hover:text-[#2a1f24] transition-colors whitespace-nowrap">
              Reasons
            </a>
            <a href="#letter" className="hover:text-[#2a1f24] transition-colors whitespace-nowrap">
              Letter
            </a>
          </div>
        </div>
      </footer>

      {/* Modals */}
      <EnvelopeModal envelope={openEnvelope} onClose={() => setOpenEnvelope(null)} />
      <PhotoLightbox photo={lightboxPhoto} onClose={() => setLightboxPhoto(null)} />
    </div>
  );
}
