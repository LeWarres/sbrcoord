/** A show ready to display. */
export interface Show {
  band: string;
  venue: string;
  country: string;
  /** yyyy-mm-dd */
  isoDate: string;
  /** Written-out date. */
  date: string;
  image: string;
}

// Dummy shows: invented venues and dates (yyyy-mm-dd). They are listed next to the uploaded ones.
export const SHOWS: { band: string; venue: string; country: string; date: string }[] = [
  { band: 'Deathmask', venue: 'Foro Calavera, Ciudad de México', country: 'México', date: '2027-01-23' },
  { band: 'Sabrina Sabrok', venue: 'Salón Escarlata, Guadalajara', country: 'México', date: '2027-02-06' },
  { band: 'Enochian Message', venue: 'The Black Vault, Los Ángeles', country: 'Estados Unidos', date: '2027-02-20' },
  { band: 'Delictivo', venue: 'El Sótano Rojo, Puebla', country: 'México', date: '2027-03-06' },
  { band: 'Deathmask', venue: 'La Cripta, Bogotá', country: 'Colombia', date: '2027-03-27' },
  { band: 'Enochian Message', venue: 'Foro Calavera, Ciudad de México', country: 'México', date: '2027-04-17' },
  { band: 'Sabrina Sabrok', venue: 'Teatro Obsidiana, Buenos Aires', country: 'Argentina', date: '2027-05-08' },
  { band: 'Delictivo', venue: 'Bodega 13, Monterrey', country: 'México', date: '2027-05-29' },
  { band: 'Deathmask', venue: 'Sala Vértigo, Madrid', country: 'España', date: '2027-06-19' },
  { band: 'Sabrina Sabrok', venue: 'The Black Vault, Los Ángeles', country: 'Estados Unidos', date: '2027-07-10' },
  { band: 'Enochian Message', venue: 'Club Penumbra, Santiago', country: 'Chile', date: '2027-08-14' },
  { band: 'Delictivo', venue: 'La Cripta, Bogotá', country: 'Colombia', date: '2027-09-11' },
];
