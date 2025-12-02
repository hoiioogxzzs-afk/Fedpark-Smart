export type User = {
  id: string;
  name: string;
  email: string;
  phone?: string;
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

export type PaymentMethod = {
  id: string;
  type: 'visa' | 'mastercard';
  last4: string;
  expiry: string;
  isDefault: boolean;
};

export type NotificationPreferences = {
  bookings: {
    confirmation: boolean;
    reminders: boolean;
    cancellation: boolean;
  },
  parking: {
    spotAvailability: boolean;
    priceChanges: boolean;
    favoriteSpots: boolean;
  },
  federatedLearning: {
    trainingComplete: boolean;
    modelUpdates: boolean;
  },
  account: {
    privacyReports: boolean;
    securityAlerts: boolean;
    paymentUpdates: boolean;
    accountChanges: boolean;
  }
}
