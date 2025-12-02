"use client";

import type { Booking } from "@/lib/definitions";
import { useMemo } from "react";
import { TrendingUp, TrendingDown, DollarSign, ParkingSquare } from "lucide-react";

type BookingSummaryProps = {
  bookings: Booking[];
};

export function BookingSummary({ bookings }: BookingSummaryProps) {
  const stats = useMemo(() => {
    const completedBookings = bookings.filter(b => b.status === 'completed');
    const totalSpend = completedBookings.reduce((sum, b) => sum + b.totalCost, 0);
    
    const locationCounts = completedBookings.reduce((acc, b) => {
        acc[b.spotName] = (acc[b.spotName] || 0) + 1;
        return acc;
    }, {} as Record<string, number>);

    const favoriteLocation = Object.keys(locationCounts).reduce((a, b) => locationCounts[a] > locationCounts[b] ? a : b, 'N/A');

    return {
      totalBookings: bookings.length,
      totalSpend,
      favoriteLocation,
    };
  }, [bookings]);

  return (
    <div className="space-y-4">
        <div className="flex items-center">
            <div className="p-3 bg-blue-100 text-blue-600 rounded-md mr-4">
                <ParkingSquare className="h-6 w-6"/>
            </div>
            <div>
                <p className="text-sm text-muted-foreground">Total Bookings</p>
                <p className="text-2xl font-bold font-headline">{stats.totalBookings}</p>
            </div>
        </div>
        <div className="flex items-center">
            <div className="p-3 bg-green-100 text-green-600 rounded-md mr-4">
                <DollarSign className="h-6 w-6"/>
            </div>
            <div>
                <p className="text-sm text-muted-foreground">Total Spending</p>
                <p className="text-2xl font-bold font-headline">${stats.totalSpend.toFixed(2)}</p>
            </div>
        </div>
        <div className="flex items-center">
            <div className="p-3 bg-orange-100 text-orange-600 rounded-md mr-4">
                <TrendingUp className="h-6 w-6"/>
            </div>
            <div>
                <p className="text-sm text-muted-foreground">Favorite Spot</p>
                <p className="text-lg font-bold font-headline">{stats.favoriteLocation}</p>
            </div>
        </div>
    </div>
  );
}
