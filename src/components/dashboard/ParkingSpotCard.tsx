import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import type { ParkingSpot } from "@/lib/definitions";
import { MapPin, Navigation, DollarSign, Ban, CheckCircle, Clock } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";

type ParkingSpotCardProps = {
  spot: ParkingSpot & { distance?: number };
  onBookNow: (spot: ParkingSpot) => void;
  onNavigate: (spot: ParkingSpot) => void;
  onSelect: (spot: ParkingSpot) => void;
  isSelected: boolean;
};

const statusConfig = {
    available: {
        icon: CheckCircle,
        badgeClass: 'bg-green-100 text-green-800 border-green-200',
        text: 'Available',
    },
    reserved: {
        icon: Clock,
        badgeClass: 'bg-orange-100 text-orange-800 border-orange-200',
        text: 'Reserved',
    },
    occupied: {
        icon: Ban,
        badgeClass: 'bg-red-100 text-red-800 border-red-200',
        text: 'Occupied',
    }
}

export function ParkingSpotCard({ spot, onBookNow, onNavigate, onSelect, isSelected }: ParkingSpotCardProps) {
  const { icon: StatusIcon, badgeClass, text: statusText } = statusConfig[spot.status];

  return (
    <Card 
        className={cn("overflow-hidden cursor-pointer transition-all", isSelected && "ring-2 ring-primary")}
        onClick={() => onSelect(spot)}
    >
      <CardHeader>
        <div className="flex justify-between items-start">
            <CardTitle className="font-headline text-base">{spot.name}</CardTitle>
            <Badge className={cn("capitalize text-xs", badgeClass)}>
                <StatusIcon className="h-3 w-3 mr-1" />
                {statusText}
            </Badge>
        </div>
        <p className="text-xs text-muted-foreground flex items-center pt-1">
          <MapPin className="h-3 w-3 mr-1.5" />
          {spot.address}
        </p>
      </CardHeader>
      <CardContent className="grid grid-cols-2 gap-4 text-sm">
        <div className="flex flex-col space-y-1">
            <span className="text-xs text-muted-foreground">Distance</span>
            <span className="font-semibold">{spot.distance ? `${spot.distance.toFixed(1)} km` : 'N/A'}</span>
        </div>
        <div className="flex flex-col space-y-1">
            <span className="text-xs text-muted-foreground">Price</span>
            <span className="font-semibold flex items-center"><DollarSign className="h-4 w-4 text-green-500 mr-1"/>{spot.rate.toFixed(2)} / hour</span>
        </div>
      </CardContent>
      <CardFooter className="grid grid-cols-2 gap-2">
        <Button 
            className="w-full bg-accent hover:bg-accent/90" 
            size="sm" 
            onClick={(e) => { e.stopPropagation(); onBookNow(spot); }}
            disabled={spot.status !== 'available'}
        >
            Book Now
        </Button>
        <Button 
            variant="outline" 
            className="w-full" 
            size="sm" 
            onClick={(e) => { e.stopPropagation(); onNavigate(spot); }}
        >
            <Navigation className="mr-2 h-4 w-4"/>
            Navigate
        </Button>
      </CardFooter>
    </Card>
  );
}
