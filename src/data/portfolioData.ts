import stageCorporateGala from '../assets/images/stage_corporate_gala_1795776533267.jpg';
import stageLuxuryReception from '../assets/images/stage_luxury_reception_1795776536049.jpg';
import stageRoyalTraditional from '../assets/images/stage_royal_traditional_1795776536054.jpg';
import stageDestinationSummit from '../assets/images/stage_destination_summit_1795776536415.jpg';

export type StageCategory =
  | 'All Events'
  | 'Corporate'
  | 'Weddings'
  | 'Traditional'
  | 'Abroad';

export interface StageShowcaseItem {
  id: string;
  indexNumber: string;
  title: string;
  category: Exclude<StageCategory, 'All Events'>;
  cityVenue: string;
  cityShort: string;
  guestCapacity: string;
  year: string;
  rolePlayed: string;
  image: string;
  brief: string;
  storyParagraphs: string[];
  highlights: string[];
  clientPartner: string;
  bookingFormat: string;
}

export interface RepertoireDiscipline {
  id: string;
  index: string;
  title: string;
  tag: string;
  summary: string;
  deliverables: string[];
  previewImage: string;
  previewCaption: string;
  bookingFormat: string;
}

export interface ClientVoice {
  id: string;
  quote: string;
  author: string;
  role: string;
  location: string;
  eventTag: string;
  rating: number;
}

export const VENUE_AND_PLANNER_LOGOS = [
  { name: 'ORIENTAL HOTEL', tag: 'LAGOS' },
  { name: 'THE DORCHESTER', tag: 'LONDON' },
  { name: 'EKO HOTEL & SUITES', tag: 'LAGOS' },
  { name: 'ZAPPHAIRE EVENTS', tag: 'PLANNER' },
  { name: 'TRANSCORP HILTON', tag: 'ABUJA' },
  { name: 'THE MONARCH', tag: 'LEKKI' },
  { name: '2706 EVENTS', tag: 'PLANNER' },
  { name: 'FEDERAL PALACE', tag: 'VI LAGOS' },
  { name: 'LANDMARK CENTRE', tag: 'LAGOS' },
];

export const SELECTED_STAGES: StageShowcaseItem[] = [
  {
    id: 'nigeria-leadership-awards-lagos',
    indexNumber: '01',
    title: 'Nigeria Leadership Awards Night',
    category: 'Corporate',
    cityVenue: 'Oriental Hotel, Victoria Island, Lagos',
    cityShort: 'Lagos',
    guestCapacity: '850 Guests',
    year: '2025',
    rolePlayed: 'Event MC',
    image: stageCorporateGala,
    brief:
      'Hosted an end-of-year awards dinner for business leaders in Lagos—keeping the speeches lively, the jokes clean, and all 14 awards running right on time.',
    storyParagraphs: [
      'Company dinners can get stiff very quickly if the host just reads off a script. For this night at Oriental Hotel, the goal was simple: keep the room respected, warm, and awake from the welcome drink to the last award.',
      'A few speakers swapped order mid-evening, so I worked closely with the stage manager to adjust on the spot. Nobody in the hall noticed a thing, and the whole evening wrapped up right on schedule.',
    ],
    highlights: [
      'Hosted 14 live award presentations without any awkward pauses',
      'Led a relaxed 20-minute Q&A chat on stage with the keynote speaker',
      'Finished the full four-hour dinner right on time',
    ],
    clientPartner: 'West Africa Leadership Forum',
    bookingFormat: 'Corporate Event / Dinner',
  },
  {
    id: 'travertine-ballroom-reception',
    indexNumber: '02',
    title: 'Chidi & Tolu’s Wedding Reception',
    category: 'Weddings',
    cityVenue: 'Landmark Event Centre, Victoria Island',
    cityShort: 'Lagos',
    guestCapacity: '1,100 Guests',
    year: '2025',
    rolePlayed: 'Wedding MC',
    image: stageLuxuryReception,
    brief:
      'A full 1,100-guest Lagos wedding reception packed with fun entrances, sweet family toasts, and a dance floor that stayed full until the band stopped playing.',
    storyParagraphs: [
      'Chidi and Tolu wanted a fun, classy wedding where both their parents’ friends and their own crew would have a great time—no dry jokes and no dragging the programme till midnight.',
      'From hyping up the bridal train entrance to keeping the toasts short and heartfelt, we moved smoothly into the after-party with the entire hall already up on their feet dancing.',
    ],
    highlights: [
      'High-energy couple and bridal train entrances timed with the live band',
      'Clean, warm humour that had both uncles and young guests laughing',
      'Smooth teamwork with the wedding planner, DJ, and catering team',
    ],
    clientPartner: '2706 Events · Lagos',
    bookingFormat: 'Wedding Reception',
  },
  {
    id: 'royal-sanyan-traditional-idana',
    indexNumber: '03',
    title: 'Adebowale & Folarin Traditional Engagement',
    category: 'Traditional',
    cityVenue: 'The Monarch Event Centre, Lekki',
    cityShort: 'Lagos',
    guestCapacity: '950 Guests',
    year: '2025',
    rolePlayed: 'Chair Lady',
    image: stageRoyalTraditional,
    brief:
      'Hosted the bride’s side for a lively Yoruba traditional engagement, blending proper family respect and sweet prayers with easy English explanations for non-Yoruba guests.',
    storyParagraphs: [
      'A good traditional engagement should honour the elders and still be fun for everyone watching. Standing for the bride’s family as Chair Lady, I guided the introductions, letter reading, and prayers with joy and grace.',
      'Since many of the groom’s friends travelled in from abroad, I translated the Yoruba proverbs and playful moments into clear English so nobody felt left out.',
    ],
    highlights: [
      'Warm, respectful family introductions and proposal letter reading',
      'Easy live English translation so non-Yoruba guests followed every joke',
      'Wrapped up the engagement right on time for photos and reception',
    ],
    clientPartner: 'Zapphaire Events · Lagos',
    bookingFormat: 'Traditional Engagement (Chair Lady)',
  },
  {
    id: 'mayfair-dorchester-destination',
    indexNumber: '04',
    title: 'Amara & Damilola’s London Wedding',
    category: 'Abroad',
    cityVenue: 'The Dorchester, Mayfair, London',
    cityShort: 'London',
    guestCapacity: '420 Guests',
    year: '2024',
    rolePlayed: 'Full-Day MC & Chair Lady',
    image: stageDestinationSummit,
    brief:
      'Hosted both the afternoon traditional rites and the evening dinner party in London for families and friends who flew in from Nigeria, the UK, and the US.',
    storyParagraphs: [
      'Hosting in London comes with strict hotel finish times, so good timing matters just as much as good vibes. I met with the venue team ahead of the wedding to lock down every cue.',
      'We went from playful Yoruba engagement traditions in the afternoon straight into a warm, joyful evening dinner and dance party—bringing full Lagos energy right into Mayfair.',
    ],
    highlights: [
      'Hosted both the afternoon traditional ceremony and evening reception',
      'Worked cleanly with the hotel crew to beat strict venue curfews',
      'Kept Nigerian, British, and international guests cheering together all night',
    ],
    clientPartner: 'Private Family Event · London',
    bookingFormat: 'Destination / Private Party',
  },
];

export const REPERTOIRE_DISCIPLINES: RepertoireDiscipline[] = [
  {
    id: 'corporate-gala',
    index: '01',
    title: 'Corporate Events, Dinners & Awards',
    tag: 'Work & Business',
    summary:
      'Smart, natural hosting for end-of-year parties, award nights, conferences, and brand launches. I keep your guests engaged, your bosses proud, and the programme right on time.',
    deliverables: [
      'Pre-event call to go through your programme and speaker list',
      'Lively hosting for awards, panels, and Q&A sessions',
      'Clean, relatable humour that fits every kind of corporate room',
    ],
    previewImage: stageCorporateGala,
    previewCaption: 'Nigeria Leadership Awards · Oriental Hotel, Lagos',
    bookingFormat: 'Corporate Event / Dinner',
  },
  {
    id: 'luxury-receptions',
    index: '02',
    title: 'Wedding Receptions',
    tag: 'Fun, Warm & Classy',
    summary:
      'Modern wedding hosting with zero cheesy games or awkward jokes—just great energy, smooth transitions, genuine laughter, and a packed dance floor.',
    deliverables: [
      'Planning the order of events together with you and your planner',
      'Hype couple entrances, sweet toast moments, and fun crowd interaction',
      'Smooth handoff to your DJ and live band so the party never dies down',
    ],
    previewImage: stageLuxuryReception,
    previewCaption: 'Chidi & Tolu’s Reception · Victoria Island, Lagos',
    bookingFormat: 'Wedding Reception',
  },
  {
    id: 'traditional-alaga',
    index: '03',
    title: 'Traditional Engagement (Chair Lady)',
    tag: 'Yoruba & Intertribal',
    summary:
      'Warm, respectful Chair Lady hosting for either the bride’s or groom’s family—full of rich Yoruba prayers, joyful songs, and clear English bridging when two cultures come together.',
    deliverables: [
      'Pre-wedding chat with both families so every custom is respected',
      'Sweet prayers, playful banter, letter reading, and bride unveiling',
      'Clear English translations for intertribal and international guests',
    ],
    previewImage: stageRoyalTraditional,
    previewCaption: 'Adebowale & Folarin Engagement · Lekki, Lagos',
    bookingFormat: 'Traditional Engagement (Chair Lady)',
  },
  {
    id: 'destination-private',
    index: '04',
    title: 'Birthdays, Milestones & Destination Events',
    tag: 'Lagos, Abuja, UK, US & Beyond',
    summary:
      'From 50th and 60th birthday dinners to destination weddings in London, Dubai, or Houston—I travel with you and bring home-grown Nigerian warmth wherever you celebrate.',
    deliverables: [
      'Full weekend hosting for welcome drinks, ceremonies, and dinner parties',
      'Direct coordination with local venues, DJs, and event planners abroad',
      'Warm storytelling that makes every table feel like family',
    ],
    previewImage: stageDestinationSummit,
    previewCaption: 'Amara & Damilola’s Wedding · Mayfair, London',
    bookingFormat: 'Destination / Private Party',
  },
];

export const CLIENT_VOICES: ClientVoice[] = [
  {
    id: 'v1',
    quote:
      'SHOBOWALE kept our 850 guests laughing all evening and somehow still finished right on time. Even when two speakers swapped slots last minute, she handled it so smoothly nobody noticed.',
    author: 'Babatunde Adewale',
    role: 'Managing Director, Meridian Energy Forum',
    location: 'Oriental Hotel · Lagos',
    eventTag: 'Corporate Dinner',
    rating: 5,
  },
  {
    id: 'v2',
    quote:
      'She hosted both our morning traditional engagement and evening wedding reception in London. Both families loved her so much—everyone kept asking for her number after the party!',
    author: 'Amara & Damilola Ogunbanjo',
    role: 'Bride & Groom',
    location: 'Mayfair · London',
    eventTag: 'Full Wedding Day',
    rating: 5,
  },
  {
    id: 'v3',
    quote:
      'As an event planner, working with SHOBOWALE gives me total peace of mind. She reads the crowd fast, follows the schedule, works nicely with the DJ and band, and keeps the room happy all night.',
    author: 'Teniola Adebayo',
    role: 'Lead Planner, Aurelia Events',
    location: 'Victoria Island · Lagos',
    eventTag: 'Event Planner',
    rating: 5,
  },
];
