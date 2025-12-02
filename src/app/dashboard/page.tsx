"use client";

import { useState, useEffect, useMemo, useCallback, useRef } from 'react';
import { ParkingSpotCard } from '@/components/dashboard/ParkingSpotCard';
import { parkingSpots as allParkingSpots } from '@/lib/data';
import type { ParkingSpot, Location } from '@/lib/definitions';
import { getDistance } from '@/lib/utils';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Button } from '@/components/ui/button';
import { List, Map as MapIcon, Compass, Search, X } from 'lucide-react';
import dynamic from 'next/dynamic';
import { Skeleton } from '@/components/ui/skeleton';
import { Sidebar } from '@/components/dashboard/map/Sidebar';
import { BookingModal } from '@/components/modals/BookingModal';
import { NavigationBanner } from '@/components/dashboard/map/NavigationBanner';
import { useToast } from '@/hooks/use-toast';

const ParkingMap = dynamic(() => import('@/components/dashboard/ParkingMap'), {
  ssr: false,
  loading: () => <Skeleton className="h-full w-full rounded-lg" />,
});


export default function DashboardPage() {
  const [userLocation, setUserLocation] = useState<Location | null>(null);
  const [locationError, setLocationError] = useState<string | null>(null);
  const [view, setView] = useState<'map' | 'list'>('map');
  
  const [spots, setSpots] = useState<ParkingSpot[]>(allParkingSpots);
  const [selectedSpot, setSelectedSpot] = useState<ParkingSpot | null>(null);
  const [sidebarOpen, setSidebarOpen] = useState(true);

  const [isBookingModalOpen, setBookingModalOpen] = useState(false);
  const [isNavigating, setIsNavigating] = useState(false);

  const { toast } = useToast();

  const watchId = useRef<number | null>(null);

  const startLocationWatch = useCallback(() => {
    if (navigator.geolocation) {
      watchId.current = navigator.geolocation.watchPosition(
        (position) => {
          setUserLocation({
            latitude: position.coords.latitude,
            longitude: position.coords.longitude,
          });
          setLocationError(null);
        },
        (error) => {
           setLocationError("Could not get your location. Please enable location services.");
           console.error(error.message);
        },
        { enableHighAccuracy: true }
      );
    } else {
      setLocationError("Geolocation is not supported by this browser.");
    }
  }, []);

  useEffect(() => {
    startLocationWatch();
    return () => {
      if (watchId.current) {
        navigator.geolocation.clearWatch(watchId.current);
      }
    };
  }, [startLocationWatch]);

  const spotsWithDistance = useMemo(() => {
    if (!userLocation) return spots.map(spot => ({ ...spot, distance: undefined }));
    return spots.map(spot => ({
      ...spot,
      distance: getDistance(userLocation.latitude, userLocation.longitude, spot.latitude, spot.longitude)
    }));
  }, [spots, userLocation]);

  const handleSelectSpot = (spot: ParkingSpot | null) => {
    setSelectedSpot(spot);
    if(spot && view === 'map') {
      if(window.innerWidth < 768) { // md breakpoint
        setSidebarOpen(false);
      }
    }
  };

  const handleRecenter = () => {
    startLocationWatch(); // Re-trigger location fetch
  };

  const handleBookNow = (spot: ParkingSpot) => {
    setSelectedSpot(spot);
    setBookingModalOpen(true);
  };
  
  const handleBookingConfirm = () => {
    if(!selectedSpot) return;
    setBookingModalOpen(false);
    toast({
        title: "Booking Confirmed!",
        description: `Your spot at ${selectedSpot.name} is reserved.`,
    });
    // In a real app, this would redirect or update booking state
    // For now, we'll just close the modal.
  };
  
  const handleStartNavigation = (spot: ParkingSpot) => {
    if (!userLocation) {
      toast({ variant: 'destructive', title: 'Location unknown', description: 'Cannot start navigation without your location.'});
      return;
    }
    setSelectedSpot(spot);
    setIsNavigating(true);
  };
  
  const handleStopNavigation = () => {
    setIsNavigating(false);
    // Don't clear selected spot, user might still be interested
  }

  const toggleView = () => setView(v => v === 'map' ? 'list' : 'map');

  return (
    <>
      <div className="h-[calc(100vh-5rem)] w-full flex overflow-hidden">
        <Sidebar 
            spots={spotsWithDistance} 
            onSelectSpot={handleSelectSpot}
            selectedSpot={selectedSpot}
            onBookNow={handleBookNow}
            onNavigate={handleStartNavigation}
            onFilterChange={setSpots}
            isOpen={sidebarOpen}
            setIsOpen={setSidebarOpen}
        />
        <main className="flex-1 h-full relative">
            <div className="absolute top-2 right-2 z-10 flex gap-2">
                <Button onClick={handleRecenter} variant="outline" size="icon" className="bg-background">
                    <Compass className="h-5 w-5" />
                </Button>
                <Button onClick={toggleView} variant="outline" size="sm" className="md:hidden bg-background">
                    {view === 'map' ? <List className="mr-2 h-4 w-4" /> : <MapIcon className="mr-2 h-4 w-4" />}
                    {view === 'map' ? 'List View' : 'Map View'}
                </Button>
            </div>
            
             {isNavigating && selectedSpot && (
                <NavigationBanner spot={selectedSpot} onStop={handleStopNavigation} />
            )}
            
            <div className={view === 'map' ? 'block h-full' : 'hidden h-full md:block'}>
                <ParkingMap 
                    userLocation={userLocation} 
                    spots={spots} 
                    error={locationError} 
                    selectedSpot={selectedSpot}
                    onSelectSpot={handleSelectSpot}
                    onBookNow={handleBookNow}
                    isNavigating={isNavigating}
                />
            </div>
            <div className={view === 'list' ? 'block md:hidden h-full p-4 bg-muted/20' : 'hidden'}>
                <ScrollArea className="h-full rounded-md">
                    <div className="space-y-4">
                    {spotsWithDistance.map((spot) => (
                        <ParkingSpotCard 
                            key={spot.id} 
                            spot={spot}
                            onBookNow={() => handleBookNow(spot)}
                            onNavigate={() => handleStartNavigation(spot)}
                            onSelect={() => handleSelectSpot(spot)}
                            isSelected={selectedSpot?.id === spot.id}
                        />
                    ))}
                    </div>
                </ScrollArea>
            </div>
        </main>
      </div>

      {isBookingModalOpen && selectedSpot && (
        <BookingModal 
          isOpen={isBookingModalOpen}
          onClose={() => setBookingModalOpen(false)}
          onConfirm={handleBookingConfirm}
          spot={selectedSpot}
        />
      )}
    </>
  );
}
