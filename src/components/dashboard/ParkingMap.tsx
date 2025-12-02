"use client";

import { useEffect, useRef } from 'react';
import type { ParkingSpot, Location } from "@/lib/definitions";
import L from 'leaflet';
import 'leaflet-routing-machine';

// Custom Icons
const createParkingIcon = (status: ParkingSpot['status']) => {
    const colorMap = {
        available: '#22c55e', // green-500
        reserved: '#f97316', // orange-500
        occupied: '#ef4444', // red-500
    };
    const color = colorMap[status] || '#64748b'; // slate-500

    return L.divIcon({
        html: `<div style="background-color: ${color};" class="relative w-8 h-8 rounded-full border-2 border-white shadow-md flex items-center justify-center text-white font-bold text-lg">P</div>`,
        className: '',
        iconSize: [32, 32],
        iconAnchor: [16, 32],
        popupAnchor: [0, -32],
    });
};

const userIcon = L.divIcon({
    html: `
        <div class="relative w-5 h-5">
            <div class="absolute inset-0 bg-blue-500 rounded-full"></div>
            <div class="absolute inset-0 bg-blue-500 rounded-full animate-ping"></div>
        </div>
    `,
    className: '',
    iconSize: [20, 20],
    iconAnchor: [10, 10],
});

type ParkingMapProps = {
  userLocation: Location | null;
  spots: ParkingSpot[];
  error: string | null;
  selectedSpot: ParkingSpot | null;
  onSelectSpot: (spot: ParkingSpot) => void;
  onBookNow: (spot: ParkingSpot) => void;
  isNavigating: boolean;
};

export default function ParkingMap({ userLocation, spots, selectedSpot, onSelectSpot, onBookNow, isNavigating }: ParkingMapProps) {
  const mapRef = useRef<HTMLDivElement>(null);
  const mapInstance = useRef<L.Map | null>(null);
  const userMarker = useRef<L.Marker | null>(null);
  const spotMarkers = useRef<Map<string, L.Marker>>(new Map());
  const routingControl = useRef<L.Routing.Control | null>(null);

  const defaultPosition: L.LatLngTuple = [40.7128, -74.0060]; // New York City

  useEffect(() => {
    if (mapRef.current && !mapInstance.current) {
        mapInstance.current = L.map(mapRef.current).setView(defaultPosition, 12);
        L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
            attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
        }).addTo(mapInstance.current);
    }
  }, [defaultPosition]);

  // Update user location marker
  useEffect(() => {
    if (mapInstance.current && userLocation) {
      const userLatLng: L.LatLngTuple = [userLocation.latitude, userLocation.longitude];
      if (!userMarker.current) {
        userMarker.current = L.marker(userLatLng, { icon: userIcon }).addTo(mapInstance.current);
      } else {
        userMarker.current.setLatLng(userLatLng);
      }
      if (!isNavigating) { // Don't recenter if navigating
        mapInstance.current.setView(userLatLng, 14);
      }
    }
  }, [userLocation, isNavigating]);

  // Update parking spot markers
  useEffect(() => {
    if (mapInstance.current) {
      const map = mapInstance.current;
      const existingIds = new Set(spots.map(s => s.id));

      // Remove old markers
      spotMarkers.current.forEach((marker, id) => {
        if (!existingIds.has(id)) {
          map.removeLayer(marker);
          spotMarkers.current.delete(id);
        }
      });
      
      // Add or update markers
      spots.forEach(spot => {
        const popupContent = `
          <div class="font-sans">
            <h3 class="font-headline font-bold text-base mb-1">${spot.name}</h3>
            <p class="text-xs text-muted-foreground">${spot.address}</p>
            <p class="text-sm my-2">
              <span class="font-semibold">${spot.status === 'available' ? 'Available' : 'Unavailable'}</span> &bull; 
              $${spot.rate.toFixed(2)}/hr
            </p>
            <button class="book-now-btn w-full text-center px-3 py-1.5 bg-accent text-accent-foreground text-sm rounded-md font-semibold" data-spot-id="${spot.id}">Book Now</button>
          </div>
        `;
        
        if (spotMarkers.current.has(spot.id)) {
          const marker = spotMarkers.current.get(spot.id)!;
          marker.setIcon(createParkingIcon(spot.status));
          marker.getPopup()?.setContent(popupContent);
        } else {
          const marker = L.marker([spot.latitude, spot.longitude], { icon: createParkingIcon(spot.status) })
            .addTo(map)
            .bindPopup(popupContent);
          
          marker.on('click', () => onSelectSpot(spot));
          spotMarkers.current.set(spot.id, marker);
        }
      });
    }
  }, [spots, onSelectSpot, onBookNow]);
  
  // Handle popup button clicks
  useEffect(() => {
    const map = mapInstance.current;
    if (!map) return;

    const onPopupOpen = (e: L.PopupEvent) => {
        const popupNode = e.popup.getElement();
        if (!popupNode) return;
        const bookBtn = popupNode.querySelector('.book-now-btn');
        if (bookBtn) {
            bookBtn.addEventListener('click', (event) => {
                const spotId = (event.target as HTMLElement).dataset.spotId;
                const spot = spots.find(s => s.id === spotId);
                if (spot) {
                    onBookNow(spot);
                }
            });
        }
    };

    map.on('popupopen', onPopupOpen);

    return () => {
        map.off('popupopen', onPopupOpen);
    };
  }, [spots, onBookNow]);

  // Handle selected spot
  useEffect(() => {
    if (mapInstance.current && selectedSpot) {
      if (!isNavigating) {
        mapInstance.current.flyTo([selectedSpot.latitude, selectedSpot.longitude], 16);
      }
      const marker = spotMarkers.current.get(selectedSpot.id);
      marker?.openPopup();
    }
  }, [selectedSpot, isNavigating]);

  // Handle navigation
  useEffect(() => {
    const map = mapInstance.current;
    if (!map) return;

    if (isNavigating && selectedSpot && userLocation) {
        if (routingControl.current) {
            map.removeControl(routingControl.current);
        }

        const waypoints = [
            L.latLng(userLocation.latitude, userLocation.longitude),
            L.latLng(selectedSpot.latitude, selectedSpot.longitude)
        ];

        routingControl.current = L.Routing.control({
            waypoints,
            routeWhileDragging: true,
            show: false, // We use our own banner
            addWaypoints: false,
            lineOptions: {
              styles: [{ color: '#2563eb', weight: 6 }]
            },
            createMarker: () => null // Disable default markers
        }).addTo(map);

    } else if (routingControl.current) {
        map.removeControl(routingControl.current);
        routingControl.current = null;
    }
    
    return () => {
        if(map && routingControl.current) {
            map.removeControl(routingControl.current);
            routingControl.current = null;
        }
    }
  }, [isNavigating, selectedSpot, userLocation]);


  return (
    <div className="h-full w-full bg-muted" ref={mapRef} />
  );
}