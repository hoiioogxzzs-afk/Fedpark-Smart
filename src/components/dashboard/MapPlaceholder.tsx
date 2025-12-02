import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import type { ParkingSpot } from "@/lib/definitions";
import { AlertCircle, MapPin, Loader2 } from "lucide-react";

type MapPlaceholderProps = {
  userLocation: { latitude: number; longitude: number } | null;
  spots: ParkingSpot[];
  error: string | null;
};

export function MapPlaceholder({ userLocation, error }: MapPlaceholderProps) {
  return (
    <Card className="h-full min-h-[400px] md:h-[calc(100vh-12rem)] flex flex-col">
      <CardHeader>
        <CardTitle className="font-headline flex items-center">
            <MapPin className="mr-2 h-6 w-6 text-primary"/>
            Parking Map
        </CardTitle>
      </CardHeader>
      <CardContent className="flex-grow flex items-center justify-center">
        <div className="text-center p-6 bg-muted/50 rounded-lg max-w-md">
          <AlertCircle className="mx-auto h-12 w-12 text-accent" />
          <h3 className="mt-4 text-lg font-semibold font-headline">Map Feature Not Enabled</h3>
          <div className="mt-2 text-sm text-muted-foreground space-y-2">
            <p>To view the interactive map, you need to configure your environment:</p>
            <ol className="text-left list-decimal list-inside space-y-1">
                <li>Install the maps library: <code className="font-code bg-secondary px-1 py-0.5 rounded">npm install @vis.gl/react-google-maps</code></li>
                <li>Create a <code className="font-code bg-secondary px-1 py-0.5 rounded">.env.local</code> file in your project root.</li>
                <li>Add your Google Maps API key to the file: <code className="font-code bg-secondary px-1 py-0.5 rounded">NEXT_PUBLIC_GOOGLE_MAPS_API_KEY=YOUR_API_KEY</code></li>
            </ol>
             <p className="pt-2">After configuration, you can replace this component with the actual map implementation.</p>
          </div>
          <div className="mt-4 border-t pt-4 text-sm">
            {error ? (
              <p className="text-destructive">Location Error: {error}</p>
            ) : userLocation ? (
              <p className="text-green-600">Successfully retrieved your location.</p>
            ) : (
                <div className="flex items-center justify-center text-muted-foreground">
                    <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                    <span>Attempting to get your location...</span>
                </div>
            )}
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
