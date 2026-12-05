export interface PhotoSlotDefinition {
  slotId: string;
  page: string;
  title: string;
  caption: string;
  aspectRatio: '16:9' | '4:3' | '3:4' | '1:1';
  defaultImage?: string;
  objectPosition?: string;
}

export const KILENA_PHOTOS = {
  officeDuo: '/assets/aistudio/WhatsApp_Image_2026-12-05_at_13.41.57_ea54bd48.jpeg',
  civicDelegation: '/assets/aistudio/WhatsApp_Image_2026-12-05_at_13.41.57__1__3b3bd308.jpeg',
  communityGreeting: '/assets/aistudio/WhatsApp_Image_2026-12-05_at_13.41.57__2__751f4c05.jpeg',
  speakingForum: '/assets/aistudio/WhatsApp_Image_2026-12-05_at_13.41.57__3__04fab081.jpeg',
  campaignPoster: '/assets/aistudio/WhatsApp_Image_2026-12-05_at_13.41.58_a44de0d9.jpeg',
  ceremonialOffice: '/assets/aistudio/WhatsApp_Image_2026-12-05_at_13.41.58__1__54654320.jpeg',
  eldersWalk: '/assets/aistudio/WhatsApp_Image_2026-12-05_at_13.41.58__2__d29941f9.jpeg',
  redShukaPortrait: '/assets/aistudio/WhatsApp_Image_2026-12-05_at_13.41.59_e8d65e93.jpeg',
} as const;

export const MAASAI_IMAGES = {
  baraza: '/images/maasai_community_baraza_1796467323135.jpg',
  agriculture: '/images/maasai_agriculture_herd_1796467319749.jpg',
  womenEnterprise: '/images/maasai_women_enterprise_1796467320291.jpg',
  education: '/images/maasai_education_students_1796467319792.jpg',
  health: '/images/maasai_health_clinic_1796467320785.jpg',
  water: '/images/maasai_water_solar_1796467321886.jpg',
} as const;

export const SITE_PROFILE = {
  fullName: 'Hon. Mary Kilena',
  campaignName: 'Hon. Mary Kilena Risie',
  officeTitle: 'Member of County Assembly (MCA)',
  shortTitle: 'Hon. Mary Kilena',
  tagline: 'Your Voice. Your Leader. Your Future · Pamoja Tujenge Rombo',
  wardEmail: 'office@marykilena.org',
  foundationEmail: 'foundation@marykilena.org',
  wardPhone: '+254 700 000 000',
  wardPhoneSecondary: '+254 700 000 001',
  officeLocation: 'Rombo Ward Office, County Assembly Annex',
  officeHours: 'Monday – Friday · 8:30 AM – 4:30 PM EAT',
  facebookHandle: 'Hon. Mary Kilena Risie (MCA)',
  facebookUrl: 'https://www.facebook.com/search/top?q=Hon.%20Mary%20Kilena%20Risie',
};

export const HERO_SLIDES = [
  {
    slotId: 'hero-slide-1',
    lead: 'Leadership should be about service, not',
    emphasis: 'Empty Promises',
  },
  {
    slotId: 'hero-slide-2',
    lead: 'If communities are ready to move forward then leaders must stand beside',
    emphasis: 'Women & Youth',
  },
  {
    slotId: 'hero-slide-3',
    lead: 'Your voice, your leader, building',
    emphasis: 'Rombo Together',
  },
];

const FOUNDATION_PRELOADED: Array<{
  image: string;
  title: string;
  caption: string;
  objectPosition: string;
}> = [
  {
    image: KILENA_PHOTOS.communityGreeting,
    title: 'Community Greeting & Outreach',
    caption: 'Hon. Mary Kilena greeting ward residents during grassroots outreach',
    objectPosition: 'object-[50%_38%]',
  },
  {
    image: KILENA_PHOTOS.eldersWalk,
    title: 'Walk With Community Elders',
    caption: 'Hon. Mary Kilena alongside Maasai elders and community leaders',
    objectPosition: 'object-[50%_35%]',
  },
  {
    image: KILENA_PHOTOS.redShukaPortrait,
    title: 'Cultural Heritage & Leadership',
    caption: 'Hon. Mary Kilena in traditional Maasai beaded regalia',
    objectPosition: 'object-[50%_15%]',
  },
  {
    image: KILENA_PHOTOS.civicDelegation,
    title: 'Community Delegation',
    caption: 'Maasai community leaders gathered at the civic grounds',
    objectPosition: 'object-center',
  },
  {
    image: KILENA_PHOTOS.speakingForum,
    title: 'Public Forum Address',
    caption: 'Hon. Mary Kilena addressing residents at a community meeting',
    objectPosition: 'object-[50%_20%]',
  },
  {
    image: KILENA_PHOTOS.ceremonialOffice,
    title: 'Office Consultation & Service',
    caption: 'Hon. Mary Kilena at the constituency leadership desk',
    objectPosition: 'object-[50%_22%]',
  },
];

export const FOUNDATION_GALLERY_SLOTS: PhotoSlotDefinition[] = Array.from(
  { length: 12 },
  (_, i) => {
    const num = String(i + 1).padStart(2, '0');
    const preloaded = FOUNDATION_PRELOADED[i];
    return {
      slotId: `foundation-gal-${num}`,
      page: 'Foundation',
      title: preloaded?.title ?? `Foundation Outreach Photo ${num}`,
      caption:
        preloaded?.caption ??
        `The Mary Kilena Foundation — Community Outreach & Empowerment (${num})`,
      aspectRatio: '1:1' as const,
      defaultImage: preloaded?.image,
      objectPosition: preloaded?.objectPosition,
    };
  }
);

export const ALL_PHOTO_SLOTS: PhotoSlotDefinition[] = [
  {
    slotId: 'hero-slide-1',
    page: 'Home',
    title: 'Hero Slide 1 Portrait',
    caption: 'Hon. Mary Kilena Risie in traditional Maasai regalia',
    aspectRatio: '16:9',
    defaultImage: KILENA_PHOTOS.redShukaPortrait,
    objectPosition: 'object-[50%_15%]',
  },
  {
    slotId: 'hero-slide-2',
    page: 'Home',
    title: 'Hero Slide 2 Community Greeting',
    caption: 'Hon. Mary Kilena greeting community members outdoors',
    aspectRatio: '16:9',
    defaultImage: KILENA_PHOTOS.communityGreeting,
    objectPosition: 'object-[50%_38%]',
  },
  {
    slotId: 'hero-slide-3',
    page: 'Home',
    title: 'Hero Slide 3 Community Address',
    caption: 'Hon. Mary Kilena addressing residents at an open public forum',
    aspectRatio: '16:9',
    defaultImage: KILENA_PHOTOS.speakingForum,
    objectPosition: 'object-[50%_20%]',
  },
  {
    slotId: 'home-bio-portrait',
    page: 'Home',
    title: 'About Section Portrait (570×368)',
    caption: 'Hon. Mary Kilena walking with community elders and leaders',
    aspectRatio: '4:3',
    defaultImage: KILENA_PHOTOS.eldersWalk,
    objectPosition: 'object-[50%_32%]',
  },
  {
    slotId: 'home-foundation-feature',
    page: 'Home',
    title: 'Home Foundation Dark Banner Background',
    caption: 'Community delegation outside civic offices',
    aspectRatio: '16:9',
    defaultImage: KILENA_PHOTOS.civicDelegation,
    objectPosition: 'object-center',
  },
  {
    slotId: 'social-video-thumb',
    page: 'Home',
    title: 'Featured Speech / Community Highlight Photo',
    caption: 'Hon. Mary Kilena addressing ward residents',
    aspectRatio: '16:9',
    defaultImage: KILENA_PHOTOS.speakingForum,
    objectPosition: 'object-[50%_20%]',
  },
  {
    slotId: 'about-banner-bg',
    page: 'About',
    title: 'About Page Top Banner Background',
    caption: 'Breadcrumb hero background for About page',
    aspectRatio: '16:9',
    defaultImage: KILENA_PHOTOS.civicDelegation,
    objectPosition: 'object-center',
  },
  {
    slotId: 'about-lead',
    page: 'About',
    title: 'About Page Main Portrait',
    caption: 'Hon. Mary Kilena Risie in traditional Maasai regalia',
    aspectRatio: '4:3',
    defaultImage: KILENA_PHOTOS.redShukaPortrait,
    objectPosition: 'object-[50%_15%]',
  },
  {
    slotId: 'about-tl-01',
    page: 'About',
    title: 'Accomplishments Timeline Photo 1',
    caption: 'Member of County Assembly — Ward Representation & Office Service',
    aspectRatio: '4:3',
    defaultImage: KILENA_PHOTOS.ceremonialOffice,
    objectPosition: 'object-[50%_22%]',
  },
  {
    slotId: 'about-tl-02',
    page: 'About',
    title: 'Accomplishments Timeline Photo 2',
    caption: 'Mary Kilena Foundation — Grassroots Outreach & Community Support',
    aspectRatio: '4:3',
    defaultImage: KILENA_PHOTOS.communityGreeting,
    objectPosition: 'object-[50%_38%]',
  },
  {
    slotId: 'about-tl-03',
    page: 'About',
    title: 'Accomplishments Timeline Photo 3',
    caption: 'Consultations with Elders & Community Development',
    aspectRatio: '4:3',
    defaultImage: KILENA_PHOTOS.eldersWalk,
    objectPosition: 'object-[50%_35%]',
  },
  {
    slotId: 'agenda-banner-bg',
    page: 'Agenda',
    title: 'Agenda Page Top Banner Background',
    caption: 'Breadcrumb hero background for Agenda page',
    aspectRatio: '16:9',
    defaultImage: KILENA_PHOTOS.civicDelegation,
    objectPosition: 'object-center',
  },
  {
    slotId: 'foundation-banner-bg',
    page: 'Foundation',
    title: 'Foundation Top Dark Banner Background',
    caption: 'Dark breadcrumb hero background for Mary Kilena Foundation',
    aspectRatio: '16:9',
    defaultImage: KILENA_PHOTOS.civicDelegation,
    objectPosition: 'object-center',
  },
  {
    slotId: 'foundation-hero',
    page: 'Foundation',
    title: 'Foundation Main Outlined Feature Banner',
    caption: 'The Mary Kilena Foundation — Community Delegation & Leadership',
    aspectRatio: '16:9',
    defaultImage: KILENA_PHOTOS.civicDelegation,
    objectPosition: 'object-center',
  },
  ...FOUNDATION_GALLERY_SLOTS,
  {
    slotId: 'gallery-banner-bg',
    page: 'Gallery',
    title: 'Gallery Page Top Banner Background',
    caption: 'Breadcrumb hero background for Gallery page',
    aspectRatio: '16:9',
    defaultImage: KILENA_PHOTOS.civicDelegation,
    objectPosition: 'object-center',
  },
  {
    slotId: 'gallery-01',
    page: 'Gallery',
    title: 'Ward Public Participation Baraza',
    caption: 'Maasai elders, women leaders, and youth in a peaceful community baraza under the acacia',
    aspectRatio: '4:3',
    defaultImage: MAASAI_IMAGES.baraza,
    objectPosition: 'object-center',
  },
  {
    slotId: 'gallery-02',
    page: 'Gallery',
    title: 'Party & Civic Leadership Consultation',
    caption: 'Hon. Mary Kilena with fellow leadership delegates during party consultations',
    aspectRatio: '4:3',
    defaultImage: KILENA_PHOTOS.officeDuo,
    objectPosition: 'object-top',
  },
  {
    slotId: 'gallery-03',
    page: 'Gallery',
    title: 'Education Bursary & School Support',
    caption: 'Kenyan Maasai secondary and primary learners studying in a sunlit ward classroom',
    aspectRatio: '4:3',
    defaultImage: MAASAI_IMAGES.education,
    objectPosition: 'object-center',
  },
  {
    slotId: 'gallery-04',
    page: 'Gallery',
    title: 'Maternal & Community Health',
    caption: 'Community health nurse consulting with a Maasai mother and child at the ward dispensary',
    aspectRatio: '4:3',
    defaultImage: MAASAI_IMAGES.health,
    objectPosition: 'object-top',
  },
  {
    slotId: 'gallery-05',
    page: 'Gallery',
    title: 'Maasai Women Chama & Enterprise',
    caption: 'Maasai women cooperative members managing beaded craft sales and table-banking ledgers',
    aspectRatio: '4:3',
    defaultImage: MAASAI_IMAGES.womenEnterprise,
    objectPosition: 'object-center',
  },
  {
    slotId: 'gallery-06',
    page: 'Gallery',
    title: 'Solar Clean Water & Infrastructure',
    caption: 'Solar-powered borehole water stand serving Maasai households and local schools',
    aspectRatio: '4:3',
    defaultImage: MAASAI_IMAGES.water,
    objectPosition: 'object-center',
  },
  {
    slotId: 'gallery-07',
    page: 'Gallery',
    title: 'Walk With Community Elders',
    caption: 'Hon. Mary Kilena alongside Maasai elders and youth leaders during community outreach',
    aspectRatio: '4:3',
    defaultImage: KILENA_PHOTOS.eldersWalk,
    objectPosition: 'object-[50%_35%]',
  },
  {
    slotId: 'gallery-08',
    page: 'Gallery',
    title: 'Rombo Ward Charter & Priorities',
    caption: 'Hon. Mary Kilena Risie ward development charter for clean water, education, health, and roads',
    aspectRatio: '4:3',
    defaultImage: KILENA_PHOTOS.campaignPoster,
    objectPosition: 'object-[50%_20%]',
  },
  {
    slotId: 'gallery-09',
    page: 'Gallery',
    title: 'Pastoralism & Agricultural Extension',
    caption: 'Maasai pastoralists tending healthy livestock and green highland pastures at golden hour',
    aspectRatio: '4:3',
    defaultImage: MAASAI_IMAGES.agriculture,
    objectPosition: 'object-center',
  },
  {
    slotId: 'news-banner-bg',
    page: 'News',
    title: 'News Page Top Banner Background',
    caption: 'Breadcrumb hero background for News page',
    aspectRatio: '16:9',
    defaultImage: KILENA_PHOTOS.civicDelegation,
    objectPosition: 'object-center',
  },
  {
    slotId: 'contact-banner-bg',
    page: 'Contact',
    title: 'Contact Page Top Banner Background',
    caption: 'Breadcrumb hero background for Contacts page',
    aspectRatio: '16:9',
    defaultImage: KILENA_PHOTOS.civicDelegation,
    objectPosition: 'object-center',
  },
];

export function getPhotoSlot(slotId: string): PhotoSlotDefinition | undefined {
  return ALL_PHOTO_SLOTS.find((slot) => slot.slotId === slotId);
}

export interface AgendaItem {
  number: string;
  slug: string;
  slotId: string;
  title: string;
  summary: string;
  priorities: string[];
  outcomeMetric: string;
}

export const AGENDA_TEN_POINTS: string[] = [
  'Championing transparent, merit-and-need-verified Ward Bursaries every academic term for secondary, TVET, and university students.',
  'Upgrading Early Childhood Development (ECDE) classrooms, learning kits, and school sanitation facilities across ward primary schools.',
  'Exercising strict County Assembly oversight over ward dispensary staffing, maternal care wings, and quarterly essential drug deliveries.',
  'Supporting Community Health Promoters (CHPs) with field kits and organizing free bi-annual community medical and eye-care camps.',
  'Prioritizing grading, culvert installation, and all-weather maintenance on rural feeder roads connecting pastoralists and smallholder farms to markets.',
  'Solarizing community boreholes, expanding livestock water troughs and school rainwater harvesting, and strengthening water committees.',
  'Empowering Maasai women chamas and beadwork cooperatives through fair county trade bylaws, shaded market stalls, and table-banking mentorship.',
  'Connecting youth groups and polytechnic graduates to vocational toolkits, digital literacy hubs, and county enterprise funds.',
  'Supporting pastoralist livestock resilience, pasture conservation, veterinary extension clinics, and cooperative produce aggregation.',
  'Convening regular public participation barazas with elders, women, and youth across every sub-location so county budgets reflect real household priorities.',
];

export const AGENDA_PILLARS: AgendaItem[] = [
  {
    number: '01',
    slug: 'agriculture',
    slotId: 'gallery-09',
    title: 'Pastoralism & Food Security',
    summary:
      'Strengthening livestock health, pasture management, veterinary extension clinics, and climate-resilient farming across the ward.',
    priorities: [
      'County livestock vaccination drives and veterinary extension support',
      'Pasture conservation and resilient cooperative livestock marketing',
      'Rural feeder road maintenance connecting grazing zones and farms to markets',
    ],
    outcomeMetric: 'Ward Cooperative Desk · Seasonal Veterinary Clinics',
  },
  {
    number: '02',
    slug: 'economy',
    slotId: 'gallery-05',
    title: 'Women Enterprise & Beadwork Co-ops',
    summary:
      'Backing Maasai women cooperatives, market vendors, and youth self-help groups with fair county trade licensing and table-banking mentorship.',
    priorities: [
      'Advocating fair county trade levies and shaded market stalls for women traders',
      'Supporting traditional Maasai beadwork collectives with wider market linkages',
      'Financial literacy and table-banking governance mentorship',
    ],
    outcomeMetric: 'Monthly Chama Clinics · Market Infrastructure Oversight',
  },
  {
    number: '03',
    slug: 'education',
    slotId: 'gallery-03',
    title: 'Education, Youth & TVET',
    summary:
      'Expanding equitable access to primary, secondary, and polytechnic education through transparent ward bursaries and ECDE classrooms.',
    priorities: [
      'Merit-based and needs-verified Ward Bursary allocation published every term',
      'Upgrading Early Childhood Development (ECDE) classrooms and learning kits',
      'Vocational polytechnic sponsorships and startup toolkits for ward youth',
    ],
    outcomeMetric: '3 Annual Term Bursary Cycles · Open Ward Vetting',
  },
  {
    number: '04',
    slug: 'health',
    slotId: 'gallery-04',
    title: 'Maternal & Community Health',
    summary:
      'Strengthening ward-level dispensaries through County Assembly budget oversight, essential medicine stocks, and community medical outreach.',
    priorities: [
      'Quarterly oversight audits on dispensary staffing and essential drug supply',
      'Safe motherhood awareness and expanded maternal-child wellness clinics',
      'Free bi-annual medical camps for eye care, hypertension, and child nutrition',
    ],
    outcomeMetric: 'Quarterly Facility Audits · Bi-Annual Outreach Camps',
  },
  {
    number: '05',
    slug: 'water-roads',
    slotId: 'gallery-06',
    title: 'Clean Water & Rural Roads',
    summary:
      'Solarizing community boreholes and grading rural access roads so families and livestock access clean water and markets year-round.',
    priorities: [
      'Borehole solarization, water kiosks, and livestock watering troughs',
      'Grading and murraming rural feeder roads and seasonal drift crossings',
      'Community water point maintenance committees and school water tanks',
    ],
    outcomeMetric: 'Public Participation Driven · Ward Project Tracking',
  },
  {
    number: '06',
    slug: 'governance',
    slotId: 'gallery-01',
    title: 'Barazas, Youth & Peace',
    summary:
      'Ensuring elders, women, and youth across every manyatta and trading centre shape County Assembly decisions through inclusive barazas.',
    priorities: [
      'Quarterly ward public participation barazas ahead of budget readings',
      'Cohesion dialogues with Maasai elders, women leaders, and youth associations',
      'Open tracking of county-funded ward development contracts',
    ],
    outcomeMetric: 'Quarterly Ward Barazas · Transparent Reporting',
  },
];

export const ACCOMPLISHMENTS_TIMELINE = [
  {
    slotId: 'about-tl-01',
    period: 'COUNTY ASSEMBLY MANDATE',
    role: 'Member of County Assembly (MCA)',
    bullets: [
      'Championing ward public participation barazas across every sub-location prior to County Annual Development Plan submissions.',
      'Advocating transparent term bursary vetting so bright and vulnerable learners stay in secondary schools and TVET institutions.',
      'Exercising active committee oversight on ward feeder roads, borehole rehabilitation, and primary healthcare medicine supplies.',
    ],
  },
  {
    slotId: 'about-tl-02',
    period: 'COMMUNITY TRUST & WELFARE',
    role: 'Founder, The Mary Kilena Foundation',
    bullets: [
      'Established a structured community development trust focused on Education, Health, and Socio-Economic Development.',
      'Partnered with local clinicians and community health volunteers to host free medical and maternal care outreach camps.',
      'Mobilized capacity-building mentorship for women chamas, market traders, and youth vocational self-help groups.',
    ],
  },
  {
    slotId: 'about-tl-03',
    period: 'GRASSROOTS LEADERSHIP',
    role: 'Community Organizer & Advocate',
    bullets: [
      'Worked closely with school parent associations, faith leaders, and elders on community cohesion and child welfare.',
      'Supported rural self-help water committees and cooperative savings initiatives to strengthen household resilience.',
    ],
  },
];

export const FOUNDATION_DATA = {
  title: 'The Mary Kilena Foundation',
  breadcrumbSubtitle: 'Gallery',
  breadcrumbLabel: 'Mary Kilena Foundation Photo Gallery',
  sectionHeading: 'Message From The Founder',
  openingQuote:
    '“You cannot hope to build a better world without improving individuals. As we work for our own improvement let us also share a general responsibility for all humanity.”',
  messageParagraphs: [
    'The Mary Kilena Foundation was established by Hon. Mary Kilena, Member of County Assembly (MCA), to build a structured, transparent vehicle for grassroots community upliftment across the ward and beyond.',
    'Initially, we responded to the many wants and needs of families and community groups through one-on-one donations; with time, and with the growing scale and complexity of local needs, we resolved to establish a dedicated Foundation framework capable of organizing lasting, accountable support.',
    'With focus on three key areas considered vital to an individual’s development and well-being — Education, Health, and Socio-Economic Development — our approach ensures that beneficiaries, parents, educators, and local stakeholders are actively involved in the whole process. We believe that lasting solutions are only realized when the people seeking support are partners in shaping solutions to their own needs.',
    '“Throughout my public and community life, my focus on development matters has favoured poverty alleviation through improved education bursaries, accessible community health outreach, and practical economic empowerment for women and youth. Setting up this Foundation allows us to channel resources systematically, maintain full transparency, and invite partners of goodwill to join us in bettering the lives of others.” — Hon. Mary Kilena, MCA',
  ],
  signatureName: 'Hon. Mary Kilena, MCA',
  signatureRole: 'Founder & Patron',
  pillars: [
    {
      index: '01',
      name: 'Education & Bursaries',
      detail: 'Secondary and TVET scholarships, dignity kits, and examination mentorship for vulnerable learners.',
    },
    {
      index: '02',
      name: 'Health & Community Outreach',
      detail: 'Mobile medical screenings, maternal care support, and dispensary equipment partnerships.',
    },
    {
      index: '03',
      name: 'Socio-Economic Development',
      detail: 'Women table-banking mentorship, youth vocational toolkits, and cooperative market access.',
    },
  ],
};

export type GalleryCategory =
  | 'All'
  | 'Servant Leadership'
  | 'Community Outreach'
  | 'County Assembly'
  | 'Women & Youth'
  | 'Ward Projects';

export interface GalleryItem {
  slotId: string;
  title: string;
  category: Exclude<GalleryCategory, 'All'>;
  caption: string;
  dateLabel: string;
}

export const GALLERY_CATEGORIES: GalleryCategory[] = [
  'All',
  'Servant Leadership',
  'Community Outreach',
  'County Assembly',
  'Women & Youth',
  'Ward Projects',
];

export const GALLERY_ITEMS: GalleryItem[] = [
  {
    slotId: 'gallery-01',
    title: 'Ward Public Participation Baraza',
    category: 'Servant Leadership',
    caption: 'Listening to residents during annual ward budget priority consultations.',
    dateLabel: 'Ward Civic Forum',
  },
  {
    slotId: 'gallery-02',
    title: 'County Assembly Oversight Debate',
    category: 'County Assembly',
    caption: 'Presenting ward development priorities on the floor of the County Assembly.',
    dateLabel: 'Assembly Chambers',
  },
  {
    slotId: 'gallery-03',
    title: 'Term Bursary Cheque Presentation',
    category: 'Community Outreach',
    caption: 'Supporting bright and vulnerable students with secondary and TVET bursaries.',
    dateLabel: 'Education Support',
  },
  {
    slotId: 'gallery-04',
    title: 'Free Medical & Eye Care Camp',
    category: 'Community Outreach',
    caption: 'Coordinating doctors and community health volunteers for ward screenings.',
    dateLabel: 'Foundation Health',
  },
  {
    slotId: 'gallery-05',
    title: 'Women Chama & Table Banking Forum',
    category: 'Women & Youth',
    caption: 'Equipping women traders with financial management and cooperative training.',
    dateLabel: 'Economic Empowerment',
  },
  {
    slotId: 'gallery-06',
    title: 'Feeder Road & Water Point Inspection',
    category: 'Ward Projects',
    caption: 'Inspecting county contractor compliance on ward access roads and boreholes.',
    dateLabel: 'Infrastructure Oversight',
  },
  {
    slotId: 'gallery-07',
    title: 'Youth Polytechnic Skills Dialogue',
    category: 'Women & Youth',
    caption: 'Connecting ward youth with vocational training and enterprise starter kits.',
    dateLabel: 'Youth Empowerment',
  },
  {
    slotId: 'gallery-08',
    title: 'Elders & Faith Leaders Consultation',
    category: 'Servant Leadership',
    caption: 'Building consensus with community elders on ward cohesion and welfare.',
    dateLabel: 'Community Dialogue',
  },
  {
    slotId: 'gallery-09',
    title: 'Smallholder Farmers Extension Clinic',
    category: 'Ward Projects',
    caption: 'Collaborating with county agronomists to strengthen household food security.',
    dateLabel: 'Agribusiness Support',
  },
];

export type NewsCategory =
  | 'All'
  | 'County Assembly'
  | 'Foundation'
  | 'Ward Development'
  | 'Speeches';

export interface NewsPost {
  id: string;
  title: string;
  category: Exclude<NewsCategory, 'All'>;
  date: string;
  readTime: string;
  excerpt: string;
  content: string[];
}

export const NEWS_CATEGORIES: NewsCategory[] = [
  'All',
  'County Assembly',
  'Foundation',
  'Ward Development',
  'Speeches',
];

export const NEWS_POSTS: NewsPost[] = [
  {
    id: 'ward-bursary-transparency-framework',
    title: 'Strengthening Ward Bursary Transparency & Youth TVET Sponsorships',
    category: 'Foundation',
    date: 'November 18, 2026',
    readTime: '4 min read',
    excerpt:
      'Hon. Mary Kilena outlines how community vetting committees and Foundation top-up grants are keeping vulnerable learners in school without bias.',
    content: [
      'Access to education remains the single most reliable bridge from household vulnerability to lasting dignity. Over the past academic calendar, our Ward Office and the Mary Kilena Foundation have prioritized open, sub-location-led vetting so that bursary support reaches orphaned learners, children of single-income households, and bright students in technical institutes.',
      'Through our expanded TVET partnership desk, young men and women enrolling in accredited polytechnics for electrical installation, tailoring, plumbing, and digital skills now receive targeted fee relief alongside basic toolkits upon graduation.',
      'Parents and school heads can submit verification documents directly through the Ward Office or via the Foundation inquiry portal prior to each term disbursement cycle.',
    ],
  },
  {
    id: 'assembly-motion-primary-healthcare',
    title: 'Assembly Address: Equipping Ward Dispensaries & Supporting Health Promoters',
    category: 'County Assembly',
    date: 'October 29, 2026',
    readTime: '5 min read',
    excerpt:
      'Remarks delivered in the County Assembly urging timely quarterly medical supplies and dignified stipends for frontline Community Health Promoters.',
    content: [
      'Primary healthcare succeeds or fails at the ward dispensary level. When mothers walk long distances only to find essential commodities out of stock, public trust in devolved healthcare erodes.',
      'During the County Assembly budget review session, Hon. Mary Kilena pressed for ring-fenced quarterly procurement schedules for rural health facilities, solar cold-chain backup for immunizations, and prompt facilitation for Community Health Promoters working door to door.',
      'Complementing legislative oversight, the Mary Kilena Foundation continues to convene bi-annual mobile outreach clinics focused on maternal wellness, vision care, and chronic illness screening.',
    ],
  },
  {
    id: 'public-participation-roads-water',
    title: 'Ward Public Participation Report: Prioritizing Water Points & Market Roads',
    category: 'Ward Development',
    date: 'October 11, 2026',
    readTime: '3 min read',
    excerpt:
      'Summary of citizen proposals collected across village barazas for inclusion in the upcoming County Annual Development Plan.',
    content: [
      'Meaningful devolution requires that ward budgets reflect what families actually experience on the ground—not priorities drafted far from the village.',
      'Across our recent barazas, residents consistently ranked three interventions above all others: solarizing community boreholes to cut diesel costs, opening culverts along seasonal market access roads, and installing market security lighting.',
      'Every submission recorded during these sessions has been compiled into our Ward Priority Memorandum for formal submission to the County Executive and Assembly Budget Committee.',
    ],
  },
  {
    id: 'women-chama-economic-speech',
    title: 'Keynote Remarks: Building Creditworthy Women Cooperatives in the Ward',
    category: 'Speeches',
    date: 'September 22, 2026',
    readTime: '4 min read',
    excerpt:
      'Speaking at the Women Enterprise Forum, Hon. Mary Kilena highlights record-keeping, collective savings, and fair county market bylaws.',
    content: [
      'Across our trading centres and rural homesteads, women carry the backbone of household commerce—yet many vibrant chamas remain locked out of formal credit due to registration gaps or prohibitive market levies.',
      'Through the Mary Kilena Foundation Socio-Economic Desk, over forty women self-help groups are receiving practical coaching on constitution drafting, transparent ledger keeping, and collective produce aggregation.',
      'In the County Assembly, our legislative focus remains clear: protect small traders from punitive licensing barriers while expanding shaded market stalls and clean sanitation facilities.',
    ],
  },
];
