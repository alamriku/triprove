export type StampShape = 'circle' | 'hexagon' | 'ticket' | 'oval' | 'octagon' | 'arch';

export interface Destination {
  id: string;
  /** Short name on buttons and in the form. */
  choice: string;
  country: string;
  code: string;
  airport: string;
  city: string;
  route: string;
  visa: string;
  days: number;
  stay: string;
  note: string;
  ink: string;
  stamp: StampShape;
  petals: number;
  depth: number;
}

export const destinations: Destination[] = [
  { id: 'india', choice: 'India', country: 'India', code: 'IND', airport: 'DEL', city: 'Delhi', route: 'Delhi, Agra and Jaipur', visa: 'Tourist', days: 7, stay: 'Connaught Place', note: 'The Taj Mahal at sunrise, Old Delhi food, then the forts of Jaipur.', ink: '#A61E4D', stamp: 'circle', petals: 12, depth: 0.42 },
  { id: 'nepal', choice: 'Nepal', country: 'Nepal', code: 'NPL', airport: 'KTM', city: 'Kathmandu', route: 'Kathmandu and Pokhara', visa: 'On arrival', days: 5, stay: 'Thamel', note: 'Old squares and mountain views, with a slow day on the lake in Pokhara.', ink: '#4326B8', stamp: 'hexagon', petals: 9, depth: 0.55 },
  { id: 'china', choice: 'China', country: 'China', code: 'CHN', airport: 'PEK', city: 'Beijing', route: 'Beijing and Shanghai', visa: 'Tourist', days: 7, stay: 'Wangfujing', note: 'The Great Wall and the Forbidden City, then a fast train to Shanghai.', ink: '#B4232C', stamp: 'octagon', petals: 8, depth: 0.5 },
  { id: 'maldives', choice: 'Maldives', country: 'Maldives', code: 'MDV', airport: 'MLE', city: 'Malé', route: 'Malé and Maafushi', visa: 'On arrival', days: 4, stay: 'Maafushi', note: 'A local island with reef trips, or a resort if you prefer.', ink: '#0B5CAD', stamp: 'oval', petals: 14, depth: 0.34 },
  { id: 'saudi', choice: 'Makkah & Madinah', country: 'Saudi Arabia', code: 'SAU', airport: 'JED', city: 'Jeddah', route: 'Makkah and Madinah', visa: 'Umrah', days: 10, stay: 'Near the Haram', note: 'Umrah, with ground transport between the two cities arranged for you.', ink: '#07513F', stamp: 'arch', petals: 16, depth: 0.38 },
];
