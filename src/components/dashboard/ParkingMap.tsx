"use client";

import { useEffect, useRef } from 'react';
import type { ParkingSpot } from "@/lib/definitions";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { MapPin, Loader2, AlertCircle } from "lucide-react";
import L from 'leaflet';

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

export function ParkingMap({ userLocation, spots, error }: ParkingMapProps) {
  const mapRef = useRef<HTMLDivElement>(null);
  const mapInstance = useRef<L.Map | null>(null);
  const defaultPosition: [number, number] = [34.052235, -118.243683]; // Default to LA
  
  useEffect(() => {
    if (mapRef.current && !mapInstance.current) {
        const position = userLocation ? [userLocation.latitude, userLocation.longitude] : defaultPosition;
        const map = L.map(mapRef.current).setView(position, 13);
        mapInstance.current = map;

        L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
            attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
        }).addTo(map);
    }

    // Handle map updates
    if (mapInstance.current) {
        const map = mapInstance.current;
        
        // Update view when user location changes
        if (userLocation) {
            map.setView([userLocation.latitude, userLocation.longitude], map.getZoom());
            // Add or update user marker
            const userMarker = L.marker([userLocation.latitude, userLocation.longitude]).addTo(map);
            userMarker.bindPopup("You are here").openPopup();
        }

        // Clear existing spot markers before adding new ones
        map.eachLayer((layer) => {
            if (layer instanceof L.Marker && (layer.getLatLng().lat !== userLocation?.latitude || layer.getLatLng().lng !== userLocation?.longitude)) {
                map.removeLayer(layer);
            }
        });
        
        // Add parking spot markers
        spots.forEach(spot => {
            const marker = L.marker([spot.latitude, spot.longitude]).addTo(map);
            marker.bindPopup(`
                <div class='font-headline font-semibold'>${spot.name}</div>
                <div>${spot.address}</div>
                <div>$${spot.pricePerHour.toFixed(2)}/hr</div>
                <div>${spot.availableSpots} / ${spot.totalSpots} available</div>
            `);
        });
    }

    // Cleanup on unmount
    return () => {
        if (mapInstance.current) {
            mapInstance.current.remove();
            mapInstance.current = null;
        }
    };
  }, [userLocation, spots, defaultPosition]);

  return (
    <Card className="h-full min-h-[400px] md:h-[calc(100vh-12rem)] flex flex-col">
      <CardHeader>
        <CardTitle className="font-headline flex items-center">
            <MapPin className="mr-2 h-6 w-6 text-primary"/>
            Parking Map
        </CardTitle>
      </CardHeader>
      <CardContent className="flex-grow p-0">
        <div ref={mapRef} className="h-full w-full rounded-b-md" />
        <div className="p-6 pt-2 text-xs text-muted-foreground">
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
