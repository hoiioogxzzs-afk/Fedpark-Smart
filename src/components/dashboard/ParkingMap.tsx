"use client";

import { MapContainer, TileLayer, Marker, Popup, useMap } from 'react-leaflet';
import type { ParkingSpot } from "@/lib/definitions";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { MapPin, Loader2, AlertCircle } from "lucide-react";
import L from 'leaflet';
import { useEffect } from 'react';

// Fix for default icon path issue with webpack
if (typeof window !== 'undefined') {
  delete (L.Icon.Default.prototype as any)._getIconUrl;
  L.Icon.Default.mergeOptions({
    iconRetinaUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon-2x.png',
    iconUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon.png',
    shadowUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-shadow.png',
  });
}


type ParkingMapProps = {
  userLocation: { latitude: number; longitude: number } | null;
  spots: ParkingSpot[];
  error: string | null;
};

const RecenterAutomatically = ({lat, lon}: {lat: number, lon: number}) => {
    const map = useMap();
     useEffect(() => {
        if (lat && lon) {
            map.setView([lat, lon]);
        }
     }, [lat, lon, map]);
     return null;
}

export function ParkingMap({ userLocation, spots, error }: ParkingMapProps) {
  const defaultPosition: [number, number] = [34.052235, -118.243683]; // Default to LA
  const position = userLocation ? [userLocation.latitude, userLocation.longitude] : defaultPosition;
  
  if (typeof window === 'undefined') {
    return (
      <Card className="h-full min-h-[400px] md:h-[calc(100vh-12rem)] flex flex-col items-center justify-center">
        <Loader2 className="h-8 w-8 animate-spin text-primary" />
        <p className="mt-4 text-muted-foreground">Loading Map...</p>
      </Card>
    );
  }
  
  return (
    <Card className="h-full min-h-[400px] md:h-[calc(100vh-12rem)] flex flex-col">
      <CardHeader>
        <CardTitle className="font-headline flex items-center">
            <MapPin className="mr-2 h-6 w-6 text-primary"/>
            Parking Map
        </CardTitle>
      </CardHeader>
      <CardContent className="flex-grow">
        <MapContainer
            key={JSON.stringify(position)} // Force re-render when position changes
            center={position} 
            zoom={13} 
            scrollWheelZoom={true} 
            className='h-full w-full rounded-md'
            placeholder={
                <div className="flex items-center justify-center h-full">
                    <Loader2 className="h-8 w-8 animate-spin text-primary" />
                </div>
            }
        >
            <TileLayer
                attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
                url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
            />
            {userLocation && (
                 <Marker position={[userLocation.latitude, userLocation.longitude]}>
                    <Popup>You are here</Popup>
                </Marker>
            )}
            {spots.map(spot => (
                <Marker key={spot.id} position={[spot.latitude, spot.longitude]}>
                    <Popup>
                        <div className='font-headline font-semibold'>{spot.name}</div>
                        <div>{spot.address}</div>
                        <div>${spot.pricePerHour.toFixed(2)}/hr</div>
                        <div>{spot.availableSpots} / {spot.totalSpots} available</div>
                    </Popup>
                </Marker>
            ))}
            {userLocation && <RecenterAutomatically lat={userLocation.latitude} lon={userLocation.longitude} />}
        </MapContainer>
        
        <div className="mt-2 text-xs text-muted-foreground">
             {error ? (
              <p className="text-destructive flex items-center"><AlertCircle className="h-4 w-4 mr-1"/> Location Error: {error}</p>
            ) : !userLocation && (
                <div className="flex items-center">
                    <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                    <span>Attempting to get your location... Defaulting to city center.</span>
                </div>
            )}
        </div>
      </CardContent>
    </Card>
  );
}
