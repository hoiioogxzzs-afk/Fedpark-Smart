export type User = {
  id: string;
  name: string;
  email: string;
};

export type ParkingSpot = {
  id: string;
  name: string;
  address: string;
  latitude: number;
  longitude: number;
  pricePerHour: number;
  availableSpots: number;
  totalSpots: number;
  imageId: string;
};

export type Booking = {
  id: string;
  spotId: string;
  userId: string;
  startTime: string;
  endTime: string;
  spotName: string;
  totalCost: number;
  status: 'active' | 'completed' | 'cancelled';
};
