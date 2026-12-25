export const MEDIA = {
  heroCake: '/src/assets/images/hero_birthday_cake_1798203255347.jpg',
  bouquet: '/src/assets/images/flower_bouquet_zehra_1798203255840.jpg',
  macarons: '/src/assets/images/scrapbook_macarons_latte_1798203256586.jpg',
  letter: '/src/assets/images/scrapbook_birthday_letter_1798203257127.jpg',
  picnic: '/src/assets/images/scrapbook_picnic_sunlight_1798203256659.jpg',
  giftBox: '/src/assets/images/gift_box_ribbons_1798203258010.jpg',
} as const;

export type ReasonCategory = 'All' | 'Kindness' | 'Daily Magic' | 'Real One' | 'For You';

export interface ReasonItem {
  id: string;
  index: string;
  title: string;
  note: string;
  category: Exclude<ReasonCategory, 'All'>;
  tone: 'blush' | 'butter' | 'mint' | 'skywash';
}

export const REASONS: ReasonItem[] = [
  {
    id: 'r1',
    index: '01',
    title: 'You actually think about me',
    note: 'Most people only text when they need something. You randomly check in, remember tiny details, and make me feel genuinely seen.',
    category: 'Real One',
    tone: 'blush',
  },
  {
    id: 'r2',
    index: '02',
    title: 'You never cared about appearances',
    note: 'Out of everyone in this loud world, you looked past the outside and cared about who I actually am. I will never stop being grateful for that.',
    category: 'Kindness',
    tone: 'butter',
  },
  {
    id: 'r3',
    index: '03',
    title: 'Effortlessly the cutest soul',
    note: 'From the way you talk about small things to the way you get excited over cute moments, you make ordinary days feel lighter.',
    category: 'Daily Magic',
    tone: 'mint',
  },
  {
    id: 'r4',
    index: '04',
    title: 'My only true safe person',
    note: 'You are my best friend and honestly the only person I can be 100% real with—no pretending, no fake smiles, just honest friendship.',
    category: 'Real One',
    tone: 'skywash',
  },
  {
    id: 'r5',
    index: '05',
    title: 'Your laugh fixes bad days',
    note: 'Even on the days where everything feels heavy or annoying, one good conversation with you somehow flips the entire mood around.',
    category: 'Daily Magic',
    tone: 'blush',
  },
  {
    id: 'r6',
    index: '06',
    title: 'Soft heart, strong spirit',
    note: 'You care deeply about the people you love, yet you handle so much quietly. Please remember you deserve that exact same gentleness back.',
    category: 'Kindness',
    tone: 'mint',
  },
  {
    id: 'r7',
    index: '07',
    title: 'The best listener ever',
    note: 'Whether it is a serious rant or the most random story at midnight, you actually listen instead of waiting for your turn to talk.',
    category: 'Real One',
    tone: 'butter',
  },
  {
    id: 'r8',
    index: '08',
    title: 'Little messages that mean everything',
    note: 'A simple text from you can turn a boring afternoon into the highlight of the whole week. You probably don’t even realize that.',
    category: 'Daily Magic',
    tone: 'skywash',
  },
  {
    id: 'r9',
    index: '09',
    title: 'You deserve loud celebrations',
    note: 'Not just on 25 January, but on every random Tuesday too. Never shrink yourself or accept less than the happiness you bring others.',
    category: 'For You',
    tone: 'blush',
  },
  {
    id: 'r10',
    index: '10',
    title: 'Zero fake energy',
    note: 'No drama, no guessing games—just a real friend who shows up with warmth and honesty. That kind of loyalty is genuinely rare.',
    category: 'Real One',
    tone: 'mint',
  },
  {
    id: 'r11',
    index: '11',
    title: 'Your tiny thoughtful habits',
    note: 'You notice when something feels off even before I say anything. Having someone pay that much attention is honestly a blessing.',
    category: 'Kindness',
    tone: 'butter',
  },
  {
    id: 'r12',
    index: '12',
    title: 'My favorite chapter of the year',
    note: 'If I had to pick one thing I’m happiest about keeping forever, it is this friendship. Happy birthday, Zehra—truly.',
    category: 'For You',
    tone: 'skywash',
  },
];

export interface OpenWhenEnvelope {
  id: string;
  title: string;
  subtitle: string;
  sealColor: string;
  greeting: string;
  body: string[];
  signOff: string;
}

export const ENVELOPES: OpenWhenEnvelope[] = [
  {
    id: 'morning',
    title: 'On your birthday morning',
    subtitle: '25 January · First read',
    sealColor: '#d93868',
    greeting: 'Happy 25th January, Zehra!',
    body: [
      'Before anyone else tells you how special today is, pause for ten seconds, take a deep breath, and smile—because the world literally got brighter on this exact date.',
      'I hope today brings you warm sunlight, your favorite food, zero stress, and reminders from everywhere of how deeply appreciated you are.',
      'I’m so ridiculously proud to call you my best friend. Go have the prettiest, happiest day imaginable.',
    ],
    signOff: 'Always cheering loudest for you',
  },
  {
    id: 'overthinking',
    title: 'When you are overthinking',
    subtitle: 'Read slowly · Deep breath',
    sealColor: '#d98e0b',
    greeting: 'Hey, slow down for a second.',
    body: [
      'Whatever your brain is looping right now, remember this: you are way kinder, smarter, and more lovable than those anxious thoughts give you credit for.',
      'Drink a glass of water, drop your shoulders, and text me. You never have to carry messy thoughts alone when I’m right here.',
      'Everything doesn’t need to be solved tonight. You are doing so much better than you think.',
    ],
    signOff: 'Here anytime, zero judgment',
  },
  {
    id: 'miss',
    title: 'When you miss talking',
    subtitle: 'Any hour · Send a ping',
    sealColor: '#267c57',
    greeting: 'Consider this your sign to text me right now.',
    body: [
      'Even if we haven’t talked for a bit or life got noisy, nothing changed on my side. You are still my favorite notification and my only real best friend.',
      'Tell me literally anything—what you ate, a funny reel you saw, or a random thought that popped into your head at 2 AM.',
      'Distance or busy weeks don’t stand a chance against a real friendship like ours.',
    ],
    signOff: 'Just one message away',
  },
  {
    id: 'doubt',
    title: 'When you forget how cute you are',
    subtitle: 'Gentle reminder · Keep forever',
    sealColor: '#3b6cb7',
    greeting: 'Excuse me? Quick reality check.',
    body: [
      'You are literally the prettiest, sweetest person inside and out. Your vibe is warm, your smile is effortless, and your heart is pure gold.',
      'People feel comfortable around you because your energy is genuinely soft and rare. Never let a bad day convince you otherwise.',
      'Save this note and reread it twice whenever you forget how wonderful you are.',
    ],
    signOff: 'Your forever hype friend',
  },
];

export const JAR_NOTES: string[] = [
  'You make every ordinary conversation feel like a good memory.',
  'Reminder: Drink water right now, eat something sweet, and stop stressing.',
  'I still can’t believe I got this lucky having you as my best friend.',
  'Your kindness is genuinely the prettiest thing about you—and you’re super cute too.',
  'No matter how noisy life gets, I’m always in your corner.',
  'You deserve flowers on random days, not just on 25 January.',
  'Thank you for never judging me and always checking in on me.',
  'If friendships had awards, you’d sweep every single category without trying.',
  'Hope the next 365 days give you everything you quietly prayed for.',
  'One text from you genuinely fixes my whole mood.',
  'You are soft-hearted, funny, thoughtful, and irreplaceable.',
  'Whenever you feel alone, remember someone is genuinely grateful you exist.',
  'Please stay exactly as sweet and real as you are right now.',
  'I’m rooting for every single dream you keep in your notes app.',
  'May your coffee stay cold/hot just the way you like it all year long.',
  'Happy 25th January—thank you for being born and becoming my homegirl.',
  'You’re the friend people write paragraphs about because words still fall short.',
  'Sending you a pocket full of sunshine, strawberry cake, and zero headaches.',
];

export const BOUQUET_FLOWERS = [
  {
    id: 'tulip',
    name: 'Blush Tulip',
    meaning: 'For the warmth you bring',
    note: 'A pink tulip means caring deeply without needing a grand speech—just like how you quietly think about me and ask if I’m doing okay.',
  },
  {
    id: 'daisy',
    name: 'Chamomile Daisy',
    meaning: 'For bright, calm energy',
    note: 'Daisies stay cheerful and bright even in simple soil. You bring that exact soft sunlight whenever you show up in a conversation.',
  },
  {
    id: 'rose',
    name: 'Cream Rose',
    meaning: 'For rare, genuine loyalty',
    note: 'Cream roses represent sincere appreciation and pure friendship—honest, steady, and never fake. That is literally you.',
  },
  {
    id: 'babysbreath',
    name: 'Baby’s Breath',
    meaning: 'For all the tiny details',
    note: 'Tiny white blossoms hold the whole bouquet together, just like all your small thoughtful check-ins hold our whole friendship together.',
  },
];

export interface ScrapbookPhoto {
  id: string;
  src: string;
  title: string;
  dateLabel: string;
  caption: string;
}

export const SCRAPBOOK_PHOTOS: ScrapbookPhoto[] = [
  {
    id: 'p1',
    src: MEDIA.macarons,
    title: 'Sweet things only',
    dateLabel: 'Macarons & iced strawberry milk',
    caption: 'If I could put your whole birthday morning onto one table, it would look just this bright, pastel, and sweet.',
  },
  {
    id: 'p2',
    src: MEDIA.picnic,
    title: 'A sunny day ahead',
    dateLabel: '25 January wish · Fresh start',
    caption: 'Wishing you a year filled with calm mornings, sunlit walks, genuine laughs, and people who treat your heart softly.',
  },
  {
    id: 'p3',
    src: MEDIA.letter,
    title: 'Kept sealed for you',
    dateLabel: 'Handwritten note · Forever keepsake',
    caption: 'No matter how fast time moves, I’ll always remember how lucky I got having a best friend as caring and real as you.',
  },
];

export interface DefaultWish {
  id: string;
  text: string;
  mood: string;
  createdAt: string;
}

export const DEFAULT_WISHES: DefaultWish[] = [
  {
    id: 'seed-1',
    text: 'May 25 January bring Zehra the biggest smile, good health, peaceful sleep, and everything her heart quietly wishes for.',
    mood: 'Grateful',
    createdAt: '25 Jan keepsake',
  },
];
