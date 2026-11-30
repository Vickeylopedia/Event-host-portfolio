export type StageCategory =
  | 'All Events'
  | 'Engagements'
  | 'Hosting'
  | 'Packaging'
  | 'Catering';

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
  imagePosition?: string;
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
  previewPosition?: string;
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
  { name: 'OLUWAKEMI ENTERTAINMENT', tag: 'WORLD' },
  { name: 'TRADITIONAL ENGAGEMENTS', tag: 'CHAIR LADY' },
  { name: 'BRIDE PRICE PACKAGING', tag: 'ERU IYAWO' },
  { name: 'WEDDING RECEPTIONS', tag: 'EVENT MC' },
  { name: 'EVENT CATERING', tag: 'FOOD & CHOPS' },
  { name: 'ACCEPTANCE LETTERS', tag: 'GOLD FRAMED' },
  { name: 'BIRTHDAYS & MILESTONES', tag: 'CELEBRATIONS' },
  { name: 'CULTURE & ELEGANCE', tag: 'LIVE HOSTING' },
];

export const SELECTED_STAGES: StageShowcaseItem[] = [
  {
    id: 'live-traditional-hosting',
    indexNumber: '01',
    title: 'Live Outdoor Celebration & MC Hosting',
    category: 'Hosting',
    cityVenue: 'Garden Marquee & Outdoor Venue, Lagos',
    cityShort: 'Lagos',
    guestCapacity: '600+ Guests',
    year: '2025',
    rolePlayed: 'Event MC & Chair Lady',
    image: '/portfolio-images/event-live-hosting.jpg',
    imagePosition: 'object-[50%_18%]',
    brief:
      'On the mic in vibrant lime lace and striped Aso-Oke, keeping an outdoor traditional celebration lively with joyful prayers, music cues, and non-stop smiles.',
    storyParagraphs: [
      'Outdoor celebrations come alive when the host truly connects with every table. Dressed in vibrant lime green lace and striped Aso-Oke, I led the entire crowd through heartfelt family introductions, playful dance moments, and upbeat sing-alongs.',
      'From the elders at the high table to friends cheering at the back, everyone stayed engaged, laughing, and dancing right through to the final prayer.',
    ],
    highlights: [
      'Lively, warm mic presence that keeps large outdoor crowds smiling',
      'Smooth coordination with talking drummers, live band, and DJ',
      'Respectful Yoruba traditions balanced with easy, joyful energy',
    ],
    clientPartner: 'Oluwakemi Entertainment World',
    bookingFormat: 'Event MC & Hosting',
  },
  {
    id: 'bride-cap-ceremony',
    indexNumber: '02',
    title: 'The Bride’s Entrance & Fila Cap Ceremony',
    category: 'Engagements',
    cityVenue: 'Traditional Engagement Hall, Lagos',
    cityShort: 'Lagos',
    guestCapacity: '850 Guests',
    year: '2025',
    rolePlayed: 'Chair Lady',
    image: '/portfolio-images/event-bride-ceremony.jpg',
    imagePosition: 'object-[50%_15%]',
    brief:
      'Standing proudly beside the glowing bride as she steps out with the groom’s embroidered Fila cap—guiding one of the sweetest traditions of a Yoruba engagement.',
    storyParagraphs: [
      'The bride’s unveiling and cap-placing moment is always the heart of a Yoruba traditional engagement. As Chair Lady, I guided the bride step by step with warm prayers, gentle humour, and clear cues so her family and photographer captured every smile.',
      'For guests attending a Yoruba engagement for the first time, I shared short, natural English explanations so both families felt completely included in the celebration.',
    ],
    highlights: [
      'Warm, graceful Chair Lady guidance for the bride’s entrance and unveiling',
      'Joyful, respectful presentation of the groom’s Fila cap and family blessings',
      'Natural bilingual hosting in Yoruba and English for every guest',
    ],
    clientPartner: 'Private Family Engagement · Lagos',
    bookingFormat: 'Traditional Engagement (Chair Lady)',
  },
  {
    id: 'bride-price-packaging',
    indexNumber: '03',
    title: 'Luxury Bride Price & Eru Iyawo Packaging',
    category: 'Packaging',
    cityVenue: 'Full Engagement Gift Display, Lagos',
    cityShort: 'Lagos',
    guestCapacity: 'Full Family List',
    year: '2025',
    rolePlayed: 'Packaging & Styling',
    image: '/portfolio-images/service-bride-price-packaging.jpg',
    imagePosition: 'object-center',
    brief:
      'Neatly wrapped Ankara gift boxes, stacked tubers of yam, golden ribboned hampers, fresh fruit baskets, and framed plaques styled beautifully for the engagement presentation.',
    storyParagraphs: [
      'Presentation matters deeply when the groom’s family brings the engagement list. Every box, fabric wrap, fruit basket, and yam stack was arranged cleanly to match the gold-and-greenery backdrop.',
      'From sourcing fresh fruits and quality hampers to wrapping each box with matching ribbons and bows, we take the stress completely off both families before the engagement morning.',
    ],
    highlights: [
      'Custom-wrapped Ankara & Aso-Oke gift boxes with matching gold bows',
      'Neat presentation of yams, fresh pineapples, fruit baskets, and hampers',
      'Delivered and styled cleanly at the venue ahead of family introductions',
    ],
    clientPartner: 'Oluwakemi Entertainment World',
    bookingFormat: 'Bride Price Packaging',
  },
  {
    id: 'framed-acceptance-letters',
    indexNumber: '04',
    title: 'Gold-Framed Proposal & Acceptance Letters',
    category: 'Packaging',
    cityVenue: 'Custom Engagement Keepsakes',
    cityShort: 'Lagos',
    guestCapacity: 'Bespoke Keepsake',
    year: '2025',
    rolePlayed: 'Engagement Keepsakes',
    image: '/portfolio-images/service-acceptance-letter.jpg',
    imagePosition: 'object-center',
    brief:
      'Ornate gold-framed Marriage Proposal and Acceptance Letters prepared with shimmering metallic borders so both families hold a lasting keepsake from the day.',
    storyParagraphs: [
      'Reading the Proposal and Marriage Acceptance Letters is a highlight everyone looks forward to during a traditional engagement. Instead of loose paper, we prepare richly detailed, gold-framed plaques that look stunning in photos and videos.',
      'Each letter is written respectfully with the families’ names and details, ready to be presented live on stage and displayed proudly at home afterward.',
    ],
    highlights: [
      'Ornate gold filigree frames with elegant wedding ring accents',
      'Custom wording tailored with both families’ names and blessings',
      'Matching Proposal Letter & Marriage Acceptance Letter sets available',
    ],
    clientPartner: 'Oluwakemi Entertainment World',
    bookingFormat: 'Framed Proposal & Acceptance Letters',
  },
  {
    id: 'outdoor-celebration-catering',
    indexNumber: '05',
    title: 'Outdoor Wedding Hosting & Event Catering',
    category: 'Catering',
    cityVenue: 'Open-Air Reception & Banquet Grounds, Lagos',
    cityShort: 'Lagos',
    guestCapacity: '500 Guests',
    year: '2025',
    rolePlayed: 'Host & Event Catering',
    image: '/portfolio-images/event-outdoor-celebration.jpg',
    imagePosition: 'object-[50%_16%]',
    brief:
      'Bringing warm Chair Lady hospitality and delicious Nigerian event catering together at an outdoor reception—making sure guests enjoy great food and great vibes.',
    storyParagraphs: [
      'A celebration is never truly complete until the food is delicious and served right on time. Alongside hosting in blush-pink lace and striped Aso-Oke, my catering team prepared and served hot Nigerian party favourites, small chops, and chilled refreshments.',
      'Because hosting and catering worked hand in hand under one roof, every table was served smoothly without breaking the flow of the party.',
    ],
    highlights: [
      'Freshly prepared Nigerian party dishes, small chops, and traditional treats',
      'Clean, timely table service coordinated smoothly with the event schedule',
      'Warm personal hospitality from welcome drinks to the final dance',
    ],
    clientPartner: 'Oluwakemi Entertainment World',
    bookingFormat: 'Event Catering & Hosting',
  },
];

export const REPERTOIRE_DISCIPLINES: RepertoireDiscipline[] = [
  {
    id: 'chair-lady-engagements',
    index: '01',
    title: 'Traditional Engagements (Chair Lady)',
    tag: 'Yoruba & Intertribal',
    summary:
      'Warm, respectful Chair Lady hosting for the bride’s or groom’s family—guiding family introductions, proposal letter reading, the Fila cap ceremony, prayers, and joyful songs.',
    deliverables: [
      'Pre-event chat with both families so every custom and title is honoured',
      'Joyful prayers, playful banter, letter reading, and bride unveiling',
      'Clear English translations so intertribal and visiting guests feel right at home',
    ],
    previewImage: '/portfolio-images/event-bride-ceremony.jpg',
    previewPosition: 'object-[50%_15%]',
    previewCaption: 'Chair Lady guiding the bride during the Fila cap ceremony',
    bookingFormat: 'Traditional Engagement (Chair Lady)',
  },
  {
    id: 'event-mc-hosting',
    index: '02',
    title: 'Weddings, Birthdays & Live MC Hosting',
    tag: 'Oluwakemi Entertainment World',
    summary:
      'Lively, natural mic hosting for wedding receptions, milestone birthdays, outdoor parties, and corporate celebrations—keeping your guests smiling and the programme right on time.',
    deliverables: [
      'High-energy couple, celebrant, and family entrances timed with your band or DJ',
      'Clean, relatable humour that keeps elders and young guests laughing together',
      'Smooth crowd flow from welcome prayers to toasts and the dance floor',
    ],
    previewImage: '/portfolio-images/event-live-hosting.jpg',
    previewPosition: 'object-[50%_18%]',
    previewCaption: 'SHOBOWALE live on the mic commanding an outdoor celebration',
    bookingFormat: 'Event MC & Hosting',
  },
  {
    id: 'bride-price-packaging',
    index: '03',
    title: 'Bride Price Packaging & Framed Letters',
    tag: 'Eru Iyawo & Keepsakes',
    summary:
      'Complete traditional engagement gift wrapping and styling—neatly wrapped Ankara boxes, stacked yams, fresh fruit hampers, golden bows, and custom gold-framed Proposal & Acceptance Letters.',
    deliverables: [
      'Neatly wrapped engagement boxes, hampers, yams, and fresh fruit baskets',
      'Custom gold-framed Marriage Proposal & Acceptance Letter plaques',
      'Colour-coordinated venue display set up cleanly before guests arrive',
    ],
    previewImage: '/portfolio-images/service-bride-price-packaging.jpg',
    previewPosition: 'object-center',
    previewCaption: 'Full Eru Iyawo gift boxes, yams, hampers & framed plaques',
    bookingFormat: 'Bride Price Packaging & Letters',
  },
  {
    id: 'event-catering-hospitality',
    index: '04',
    title: 'Event Catering & Refreshments',
    tag: 'Food, Small Chops & Service',
    summary:
      'Tasty Nigerian party food, small chops, traditional engagement refreshments, and neat serving setup for weddings, engagements, birthdays, and family gatherings.',
    deliverables: [
      'Freshly cooked Nigerian party dishes, grilled platters, and small chops',
      'Traditional engagement refreshments and well-presented serving stations',
      'Friendly, tidy catering staff coordinated right alongside your event schedule',
    ],
    previewImage: '/portfolio-images/event-outdoor-celebration.jpg',
    previewPosition: 'object-[50%_16%]',
    previewCaption: 'Outdoor wedding hosting & full catering coordination',
    bookingFormat: 'Event Catering & Refreshments',
  },
];

export const CLIENT_VOICES: ClientVoice[] = [
  {
    id: 'v1',
    quote:
      'SHOBOWALE handled our Chair Lady hosting AND wrapped our entire bride price display with framed acceptance letters. Both families could not stop taking photos of the setup!',
    author: 'Funmilayo & Tunde Adekoya',
    role: 'Bride & Groom',
    location: 'Lekki · Lagos',
    eventTag: 'Chair Lady & Packaging',
    rating: 5,
  },
  {
    id: 'v2',
    quote:
      'Her energy on the mic is unmatched, and the catering she provided for our outdoor party had every single guest asking for seconds. Everything ran smoothly from start to finish.',
    author: 'Babatunde Adewale',
    role: 'Celebrant & Family Host',
    location: 'Victoria Island · Lagos',
    eventTag: 'Hosting & Catering',
    rating: 5,
  },
  {
    id: 'v3',
    quote:
      'She hosted both our traditional engagement and reception with so much warmth and respect. Even our friends who flew in from London understood every joke and danced all evening.',
    author: 'Amara & Damilola Ogunbanjo',
    role: 'Bride & Groom',
    location: 'Lagos & London',
    eventTag: 'Full Wedding Day',
    rating: 5,
  },
];
