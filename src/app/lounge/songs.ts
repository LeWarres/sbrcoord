export interface Song {
  title: string;
  band: string;
  cover: string;
  src: string;
}

// Dummy singles: the audio is generated demo riffs, not the bands' music. Listed after the uploaded ones.
export const SONGS: Song[] = [
  { title: 'México Lindo y Maldito', band: 'Deathmask', cover: 'bands/deathmask.webp', src: 'audio/deathmask-1.mp3' },
  { title: 'Achilles', band: 'Enochian Message', cover: 'bands/enochian-message.webp', src: 'audio/enochian-message-1.mp3' },
  { title: 'Sin Fianza', band: 'Delictivo', cover: 'bands/delictivo.webp', src: 'audio/delictivo-1.mp3' },
  { title: 'Yo Soy la Locura', band: 'Sabrina Sabrok', cover: 'bands/sabrina-sabrok.webp', src: 'audio/sabrina-sabrok-1.mp3' },
  { title: 'Ceniza Eterna', band: 'Deathmask', cover: 'covers/deathmask-2.webp', src: 'audio/deathmask-2.mp3' },
  { title: 'Séptimo Sello', band: 'Enochian Message', cover: 'covers/enochian-message-2.webp', src: 'audio/enochian-message-2.mp3' },
  { title: 'Calle Muerta', band: 'Delictivo', cover: 'covers/delictivo-2.webp', src: 'audio/delictivo-2.mp3' },
  { title: 'Látigo', band: 'Sabrina Sabrok', cover: 'covers/sabrina-sabrok-2.webp', src: 'audio/sabrina-sabrok-2.mp3' },
  { title: 'Trono de Huesos', band: 'Deathmask', cover: 'covers/deathmask-3.webp', src: 'audio/deathmask-3.mp3' },
  { title: 'Lengua de Ángeles', band: 'Enochian Message', cover: 'covers/enochian-message-3.webp', src: 'audio/enochian-message-3.mp3' },
  { title: 'Reincidente', band: 'Delictivo', cover: 'covers/delictivo-3.webp', src: 'audio/delictivo-3.mp3' },
  { title: 'Medianoche Rosa', band: 'Sabrina Sabrok', cover: 'covers/sabrina-sabrok-3.webp', src: 'audio/sabrina-sabrok-3.mp3' },
];
