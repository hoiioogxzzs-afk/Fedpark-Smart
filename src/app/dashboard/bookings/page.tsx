import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Bookmark } from "lucide-react";
import type { Booking } from "@/lib/definitions";

// Mock data for bookings
const mockBookings: Booking[] = [
  {
    id: "booking-1",
    spotId: "ps-1",
    userId: "1",
    startTime: "2024-07-28T10:00:00Z",
    endTime: "2024-07-28T12:00:00Z",
    spotName: "Downtown Garage",
    totalCost: 11.00,
  },
  {
    id: "booking-2",
    spotId: "ps-3",
    userId: "1",
    startTime: "2024-07-27T15:00:00Z",
    endTime: "2024-07-27T16:00:00Z",
    spotName: "Seaside Parking",
    totalCost: 7.00,
  },
];

const BookingCard = ({ booking }: { booking: Booking }) => (
  <Card>
    <CardHeader>
      <CardTitle className="font-headline text-lg">{booking.spotName}</CardTitle>
      <CardDescription>
        {new Date(booking.startTime).toLocaleString()} - {new Date(booking.endTime).toLocaleTimeString()}
      </CardDescription>
    </CardHeader>
    <CardContent>
      <p className="font-semibold text-primary">Total Cost: ${booking.totalCost.toFixed(2)}</p>
    </CardContent>
  </Card>
);

export default function BookingsPage() {
  const bookings = mockBookings;

  return (
    <div className="space-y-6">
      <div className="flex items-center gap-4">
        <Bookmark className="h-8 w-8 text-primary" />
        <div>
            <h1 className="text-2xl font-bold font-headline">My Bookings</h1>
            <p className="text-muted-foreground">View and manage your past and upcoming parking bookings.</p>
        </div>
      </div>

      {bookings.length > 0 ? (
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {bookings.map((booking) => (
            <BookingCard key={booking.id} booking={booking} />
          ))}
        </div>
      ) : (
        <Card className="flex flex-col items-center justify-center p-12 text-center">
            <CardHeader>
                <div className="mx-auto bg-secondary p-3 rounded-full">
                    <Bookmark className="h-8 w-8 text-muted-foreground" />
                </div>
                <CardTitle className="mt-4 font-headline">No Bookings Yet</CardTitle>
            </CardHeader>
            <CardContent>
                <CardDescription>When you book a parking spot, it will appear here.</CardDescription>
            </CardContent>
        </Card>
      )}
    </div>
  );
}
