"use client";

import type { ParkingSpot } from '@/lib/definitions';
import { Button } from '@/components/ui/button';
import { Navigation, X } from 'lucide-react';

type NavigationBannerProps = {
    spot: ParkingSpot;
    onStop: () => void;
};

export function NavigationBanner({ spot, onStop }: NavigationBannerProps) {
    return (
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-11/12 max-w-md z-10 mt-2">
            <div className="bg-primary text-primary-foreground rounded-lg shadow-lg p-3 flex items-center justify-between gap-4">
                <div className="flex items-center gap-3 overflow-hidden">
                    <Navigation className="h-5 w-5 flex-shrink-0" />
                    <div className="overflow-hidden">
                        <p className="text-xs">Navigating to:</p>
                        <p className="font-semibold truncate">{spot.name}</p>
                    </div>
                </div>
                <Button variant="destructive" size="icon" className="h-8 w-8 flex-shrink-0" onClick={onStop}>
                    <X className="h-5 w-5" />
                </Button>
            </div>
        </div>
    );
}
