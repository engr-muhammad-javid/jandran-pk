/** Sample records are for filter demonstrations only. Null values deliberately
 * distinguish unknown operational details from verified data. */
export type Station = {
  id: string;
  stationName: string;
  province: string;
  district: string;
  city: string;
  address: string | null;
  coordinates: { latitude: number; longitude: number } | null;
  availableFuels: string[];
  facilities: string[];
  openingHours: string | null;
  contactDetails: { telephone?: string; email?: string } | null;
  operationalStatus: 'sample' | 'open' | 'temporarily closed' | 'planned';
};

export const stations: Station[] = [
  { id: 'sample-punjab', stationName: 'City forecourt', province: 'Punjab', district: 'Lahore', city: 'Lahore', availableFuels: ['Petrol', 'High-speed diesel'], facilities: ['Air point', 'Washrooms'] },
  { id: 'sample-sindh', stationName: 'Roadside forecourt', province: 'Sindh', district: 'Hyderabad', city: 'Hyderabad', availableFuels: ['High-speed diesel'], facilities: ['Washrooms', 'Heavy vehicle access'] },
  { id: 'sample-kp', stationName: 'Neighbourhood forecourt', province: 'Khyber Pakhtunkhwa', district: 'Peshawar', city: 'Peshawar', availableFuels: ['Petrol'], facilities: ['Air point'] },
  { id: 'sample-balochistan', stationName: 'Highway forecourt', province: 'Balochistan', district: 'Quetta', city: 'Quetta', availableFuels: ['Petrol', 'High-speed diesel'], facilities: ['Heavy vehicle access'] },
].map(station => ({ ...station, operationalStatus: 'sample', coordinates: null, address: null, openingHours: null, contactDetails: null }));
