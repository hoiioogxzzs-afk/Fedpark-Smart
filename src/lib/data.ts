import type { ParkingSpot } from './definitions';

export const parkingSpots: ParkingSpot[] = [
  {
    id: 'ps-1',
    name: 'Downtown Garage',
    address: '123 Main St, Metropolis',
    latitude: 34.052235,
    longitude: -118.243683,
    pricePerHour: 5.5,
    availableSpots: 15,
    totalSpots: 100,
    imageId: 'parking-1'
  },
  {
    id: 'ps-2',
    name: 'Uptown Lot',
    address: '456 Oak Ave, Metropolis',
    latitude: 34.062235,
    longitude: -118.253683,
    pricePerHour: 3.0,
    availableSpots: 45,
    totalSpots: 70,
    imageId: 'parking-2'
  },
  {
    id: 'ps-3',
    name: 'Seaside Parking',
    address: '789 Beach Blvd, Metropolis',
    latitude: 34.042235,
    longitude: -118.263683,
    pricePerHour: 7.0,
    availableSpots: 5,
    totalSpots: 50,
    imageId: 'parking-3'
  },
  {
    id: 'ps-4',
    name: 'Tech Center Parkade',
    address: '101 Silicon Way, Metropolis',
    latitude: 34.055235,
    longitude: -118.233683,
    pricePerHour: 4.5,
    availableSpots: 22,
    totalSpots: 250,
    imageId: 'parking-4'
  },
  {
    id: 'ps-5',
    name: 'Mall of Metropolis Lot',
    address: '202 Shopper Ln, Metropolis',
    latitude: 34.032235,
    longitude: -118.243683,
    pricePerHour: 2.0,
    availableSpots: 120,
    totalSpots: 500,
    imageId: 'parking-5'
  },
];
