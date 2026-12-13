export interface IntroFrame { word: string; cap: string; bg: string }
export interface ClubEvent { n: string; title: string; kind: string; date: string; hue: number; link?: string }
export interface Person { name: string; role: string; teamName?: string; members?: string[] }
export interface Social { label: string; handle: string; href: string }
export interface ContactInfo { email: string; socials: Social[]; address: string[] }
export interface GalleryPhoto {
  src: string;
  alt: string;
  preview?: string;
  previewSmall?: string;
}
export interface GalleryEvent { event: string; date: string; photos: GalleryPhoto[] }

export const introFrames: IntroFrame[] = ([
  ['Code', '01 — PATCHES TO FIREFOX', 250],
  ['Docs', '02 — MDN WEB DOCS', 225],
  ['Hack', '03 — 24H HACKATHON', 270],
  ['L10n', '04 — FIREFOX IN HINDI', 205],
  ['Test', '05 — NIGHTLY, DAILY', 240],
  ['Ship', '06 — FIRST PATCH', 285],
  ['Open', '07 — THE OPEN WEB', 215],
] as [string, string, number][]).map(([word, cap, h]) => ({
  word, cap,
  bg: `radial-gradient(75% 65% at 50% 38%,oklch(0.56 0.11 ${h}),oklch(0.3 0.08 ${h + 10}) 45%,oklch(0.13 0.03 ${h + 15}) 85%)`,
}));

export const heroCopy: string = 'The official Mozilla campus club at VIT Bhopal. Late nights, loud ideas and a crew that turns them into something real.';

export const manifesto: string = "We're a room full of curious people — coders, designers, writers and storytellers. We share what we know, build things that matter, and make sure nobody on campus has to learn alone.";

// add a link:"https://whatever" link in the event, and it will lead to that page
// not having the link just scrolls down to the contacts
export const events: ClubEvent[] = [
  { n: '01', title: 'Hack the Web 2026', kind: 'HACKATHON', date: '2026-10-25', hue: 290 },
  { n: '02', title: 'DevTools, deep dive', kind: 'WORKSHOP', date: '2026-10-16', hue: 255 },
  { n: '03', title: 'Firefox in Hindi', kind: 'L10N SPRINT', date: '2026-11-05', hue: 330 },
  { n: '04', title: 'Privacy by design', kind: 'TALK', date: '2026-11-13', hue: 220 },
  { n: '05', title: 'Your first patch', kind: 'MENTORING', date: '2026-11-20', hue: 310 },
];

// Add an event photo with a full image and optional smaller carousel previews.
const galleryPhoto = (name: string, alt = ''): GalleryPhoto => {
  return {
    src: '/gallery/' + name + '.jpeg',
    alt,
    previewSmall: '/gallery/previews/' + name + '-480.webp',
    preview: '/gallery/previews/' + name + '-840.webp',
  };
};
export const gallery: GalleryEvent[] = [
  {
    event: "", date: "",
    photos: [
      galleryPhoto('PXL_20260226_104915077'),
      galleryPhoto('20240509_100232'),
      galleryPhoto('20240509_102318'),
      galleryPhoto('20240509_105304'),
      galleryPhoto('20240509_105330'),
      galleryPhoto('20240509_112835'),
      galleryPhoto('20240509_112903'),
      galleryPhoto('20240509_113737'),
      galleryPhoto('20240509_114456'),
      galleryPhoto('20240510_140137'),
      galleryPhoto('20240812_145937'),
      galleryPhoto('20250220_122614'),
      galleryPhoto('20250220_122630'),
      // { src: '/gallery/IMG_1534.HEIC', alt: '' },
      galleryPhoto('IMG_3621'),
      galleryPhoto('IMG_7064'),
      galleryPhoto('PXL_20260226_105426606'),
    ],
  }
  // {
  //   event: 'Hackathon', date: '2025',
  //   photos: [
      // { src: '/gallery/img1.png', alt: 'test1' },
      // { src: '/gallery/img2.png', alt: 'test2' },
  //   ],
  // },
  // {
  //   event: 'Workshop', date: '2025',
  //   photos: [
  //     { src: '/gallery/img3.png', alt: 'test3' },
  //   ],
  // },
];

export const marqueeWords: string[] = ['Learn', 'Build', 'Ship', 'Hack', 'Translate', 'Test', 'Belong'];

export const team: Person[] = [
  { name: 'Heeral Jiwnani', role: 'PRESIDENT' },
  { name: 'Vatsal Mahajan', role: 'VICE PRESIDENT' },
  { name: 'Deepti Singh', role: 'GENERAL SECRETARY' },
  {
    name: 'Prem Patro', role: 'TECHNICAL LEAD', teamName: 'TECHNICAL TEAM',
    members: [
      'Swastik Kaurav',
      'Gandem Venkata Sai Prathik',
      'Chaitanya Mehta',
      'Siddhi Agrawal',
      'Vartika Tomar',
      'Manan Aasi',
      'Vishal Soni',
      'Padma Tripathi',
    ],
  },
  {
    name: 'Aishwarya Masetty', role: 'EVENT LEAD', teamName: 'EVENTS TEAM',
    members: [
      'Aryak S Kayanat',
      'Abhinav K Manoj',
      'Aarush Sudheer',
      'Ayan Maiti',
      'Bhanu Varma U',
      'Nityam',
      'Mitul Khanna',
      'Swarit Singh',
      'Snehal Yadav',
    ],
  },
  // TODO: PR team names not collected yet
  { name: 'Bhumika Gupta', role: 'PR LEAD', teamName: 'PR TEAM', members: [] },
  {
    name: 'Vaishnavi Tiwary', role: 'CREATIVE LEAD', teamName: 'CREATIVE TEAM',
    members: [
      'Deepanshu Suthar',
      'Anjali Kumari',
      'Bharti',
      'Shivam Varu',
      'Anjali Patni',
    ],
  },
  {
    name: 'Ashwin Pillai', role: 'MEDIA LEAD', teamName: 'MEDIA TEAM',
    members: [
      'Aryan Menon',
      'Niran Krishna AR',
      'George Koshy',
    ],
  },
  {
    name: 'Kevin George', role: 'CONTENT LEAD', teamName: 'CONTENT TEAM',
    members: [
      'Pranjal',
      'Kaavya',
    ],
  },
];

export const contact: ContactInfo = {
  email: 'mozilla.firefox@vitbhopal.ac.in',
  socials: [
    { label: 'Instagram', handle: '@firefoxclub.vitb', href: 'https://www.instagram.com/mozillafirefox.vitbhopal/' },
    { label: 'LinkedIn', handle: 'Firefox Club VITB', href: 'https://www.linkedin.com/company/mozilla-firefox-club-vit-bhopal/' },
    { label: 'GitHub', handle: 'firefoxclub-vitb', href: 'https://github.com/Mozilla-Firefox-Club-VIT-Bhopal' },
  ],
  address: ['VIT Bhopal University', 'Kothrikalan, Sehore', 'Madhya Pradesh 466114'],
};