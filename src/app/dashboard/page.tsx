"use client";

import { useState, useEffect } from 'react';
import { ParkingSpotCard } from '@/components/dashboard/ParkingSpotCard';
import { parkingSpots } from '@/lib/data';
import type { ParkingSpot } from '@/lib/definitions';
import { getDistance } from '@/lib/utils';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Loader2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { List, Map } from 'lucide-react';
import dynamic from 'next/dynamic';
import { Skeleton } from '@/components/ui/skeleton';

const ParkingMap = dynamic(() => import('@/components/dashboard/ParkingMap').then(mod => mod.ParkingMap), {
  ssr: false,
  loading: () => <Skeleton className="h-full w-full" />,
});

type Location = {
  latitude: number;
  longitude: number;
};

export default function DashboardPage() {
  const [userLocation, setUserLocation] = useState<Location | null>(null);
  const [locationError, setLocationError] = useState<string | null>(null);
  const [view, setView] = useState<'map' | 'list'>('map');

  useEffect(() => {
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (position) => {
          setUserLocation({
            latitude: position.coords.latitude,
            longitude: position.coords.longitude,
          });
          setLocationError(null);
        },
        (error) => {
          setLocationError(error.message);
        }
      );
    } else {
      setLocationError("Geolocation is not supported by this browser.");
    }
  }, []);

  const sortedSpots = userLocation
    ? [...parkingSpots].sort((a, b) => {
        const distA = getDistance(userLocation.latitude, userLocation.longitude, a.latitude, a.longitude);
        const distB = getDistance(userLocation.latitude, userLocation.longitude, b.latitude, b.longitude);
        return distA - distB;
      })
    : parkingSpots;
    
  const toggleView = () => setView(v => v === 'map' ? 'list' : 'map');

  return (
    <div className="grid h-full grid-cols-1 gap-6 md:grid-cols-3 lg:grid-cols-4">
      <div className="md:col-span-2 lg:col-span-3 h-[calc(100vh-10rem)] md:h-auto">
        <div className='flex justify-end mb-2 md:hidden'>
            <Button onClick={toggleView} variant="outline" size="sm">
                {view === 'map' ? <List className="mr-2 h-4 w-4" /> : <Map className="mr-2 h-4 w-4" />}
                {view === 'map' ? 'List View' : 'Map View'}
            </Button>
        </div>
        <div className={view === 'map' ? 'block h-full md:block' : 'hidden md:block h-full'}>
            <ParkingMap userLocation={userLocation} spots={parkingSpots} error={locationError} />
        </div>
        <div className={view === 'list' ? 'block md:hidden' : 'hidden'}>
             <ScrollArea className="h-[calc(100vh-14rem)] rounded-md">
                <div className="space-y-4">
                  {sortedSpots.map((spot) => (
                    <ParkingSpotCard key={spot.id} spot={spot} userLocation={userLocation} />
                  ))}
                </div>
              </ScrollArea>
        </div>
      </div>
      <div className="hidden md:block">
        <h2 className="text-xl font-headline font-semibold mb-4 text-primary">Nearby Parking</h2>
        {!userLocation && !locationError && (
          <div className="flex items-center text-muted-foreground">
            <Loader2 className="mr-2 h-4 w-4 animate-spin" />
            <span>Getting your location...</span>
          </div>
        )}
        <ScrollArea className="h-[calc(100vh-14rem)] rounded-md">
          <div className="space-y-4">
            {sortedSpots.map((spot) => (
              <ParkingSpotCard key={spot.id} spot={spot} userLocation={userLocation} />
            ))}
          </div>
        </ScrollArea>
      </div>
    </div>
  );
}
