/** A product ready to display. */
export interface Product {
  name: string;
  price: number;
  shipping: number;
  photo: string;
}

// Dummy products with invented prices. Listed after the uploaded ones.
export const PRODUCTS: Product[] = [
  { name: 'Playera Deathmask', price: 380, shipping: 99, photo: 'merch/playera-deathmask.webp' },
  { name: 'Disco Deathmask', price: 250, shipping: 79, photo: 'merch/disco-deathmask.webp' },
  { name: 'Playera Enochian Message', price: 380, shipping: 99, photo: 'merch/playera-enochian-message.webp' },
  { name: 'Disco Enochian Message', price: 250, shipping: 79, photo: 'merch/disco-enochian-message.webp' },
  { name: 'Playera Delictivo', price: 350, shipping: 99, photo: 'merch/playera-delictivo.webp' },
  { name: 'Disco Delictivo', price: 220, shipping: 79, photo: 'merch/disco-delictivo.webp' },
  { name: 'Playera Sabrina Sabrok', price: 420, shipping: 99, photo: 'merch/playera-sabrina-sabrok.webp' },
  { name: 'Disco Sabrina Sabrok', price: 280, shipping: 79, photo: 'merch/disco-sabrina-sabrok.webp' },
  { name: 'Playera Sabrok Records', price: 350, shipping: 99, photo: 'merch/playera-sabrok-records.webp' },
];
