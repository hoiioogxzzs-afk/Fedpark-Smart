import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import type { ParkingSpot } from "@/lib/definitions";
import { getDistance } from "@/lib/utils";
import Image from "next/image";
import { PlaceHolderImages } from "@/lib/placeholder-images";
import { MapPin, Navigation, DollarSign } from "lucide-react";

type ParkingSpotCardProps = {
  spot: ParkingSpot;
  userLocation: { latitude: number; longitude: number } | null;
};

export function ParkingSpotCard({ spot, userLocation }: ParkingSpotCardProps) {
  const distance = userLocation
    ? getDistance(userLocation.latitude, userLocation.longitude, spot.latitude, spot.longitude).toFixed(1)
    : null;

  const image = PlaceHolderImages.find((img) => img.id === spot.imageId);

  return (
    <Card className="overflow-hidden">
      {image && (
        <div className="relative h-40 w-full">
            <Image
                src={image.imageUrl}
                alt={image.description}
                fill
                style={{ objectFit: 'cover' }}
                data-ai-hint={image.imageHint}
            />
        </div>
      )}
      <CardHeader>
        <CardTitle className="font-headline text-lg">{spot.name}</CardTitle>
        <p className="text-sm text-muted-foreground flex items-center pt-1">
          <MapPin className="h-4 w-4 mr-1.5" />
          {spot.address}
        </p>
      </CardHeader>
      <CardContent className="grid grid-cols-2 gap-4 text-sm">
        <div className="flex flex-col space-y-1">
            <span className="text-muted-foreground">Availability</span>
            <span className="font-semibold">{spot.availableSpots} / {spot.totalSpots}</span>
        </div>
        <div className="flex flex-col space-y-1">
            <span className="text-muted-foreground">Distance</span>
            <span className="font-semibold">{distance ? `${distance} km` : 'N/A'}</span>
        </div>
         <div className="flex flex-col space-y-1 col-span-2">
            <span className="text-muted-foreground">Price</span>
            <span className="font-semibold flex items-center"><DollarSign className="h-4 w-4 text-green-500 mr-1"/>{spot.pricePerHour.toFixed(2)} / hour</span>
        </div>
      </CardContent>
      <CardFooter className="gap-2">
        <Button className="w-full bg-accent hover:bg-accent/90">Book Now</Button>
        <Button variant="outline" className="w-full"><Navigation className="mr-2 h-4 w-4"/>Navigate</Button>
      </CardFooter>
    </Card>
  );
}
