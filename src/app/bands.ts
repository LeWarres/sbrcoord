export interface Band {
  id: string;
  name: string;
  price: number;
  /** Also listed under Nuevas Bandas on the Conócenos page. */
  isNew: boolean;
  image: string;
  /** Contact email. */
  email: string;
  socials: { label: string; url: string }[];
}

// Dummy links: example.com never belongs to anyone. Replace with each band's real accounts.
const dummySocials = (id: string) =>
  ['Instagram', 'YouTube', 'Spotify'].map((label) => ({ label, url: `https://example.com/${id}/${label.toLowerCase()}` }));

// Names and images are real; fees, emails and links are dummy data.
export const BANDS: Band[] = [
  {
    id: 'deathmask',
    name: 'Deathmask',
    price: 5000,
    isNew: false,
    image: 'bands/deathmask.webp',
    email: 'booking@example.com',
    socials: dummySocials('deathmask'),
  },
  {
    id: 'enochian-message',
    name: 'Enochian Message',
    price: 4000,
    isNew: true,
    image: 'bands/enochian-message.webp',
    email: 'booking@example.com',
    socials: dummySocials('enochian-message'),
  },
  {
    id: 'delictivo',
    name: 'Delictivo',
    price: 3500,
    isNew: true,
    image: 'bands/delictivo.webp',
    email: 'booking@example.com',
    socials: dummySocials('delictivo'),
  },
  {
    id: 'sabrina-sabrok',
    name: 'Sabrina Sabrok',
    price: 8000,
    isNew: false,
    image: 'bands/sabrina-sabrok.webp',
    email: 'booking@example.com',
    socials: dummySocials('sabrina-sabrok'),
  },
];

/** Uploads store the band as typed text, so match ignoring case and outer spaces. */
export function findBand(name: string): Band | undefined {
  const key = name.trim().toLowerCase();
  return BANDS.find((band) => band.name.toLowerCase() === key);
}
