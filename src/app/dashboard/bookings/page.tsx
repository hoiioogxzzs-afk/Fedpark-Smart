"use client";

import { useState, useMemo, useEffect } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Button } from "@/components/ui/button";
import { Bookmark, Search, SlidersHorizontal, BarChart2 } from "lucide-react";
import type { Booking } from "@/lib/definitions";
import { BookingCard } from "@/components/dashboard/BookingCard";
import { BookingSummary } from "@/components/dashboard/BookingSummary";
import { CancelBookingModal } from "@/components/modals/CancelBookingModal";
import { ExtendBookingModal } from "@/components/modals/ExtendBookingModal";

// Mock data with status
const mockBookings: Booking[] = [
  {
    id: "booking-1", spotId: "ps-1", userId: "1",
    startTime: new Date(Date.now() - 3600 * 1000).toISOString(), // 1 hour ago
    endTime: new Date(Date.now() + 3600 * 1000).toISOString(), // 1 hour from now
    spotName: "Downtown Garage", totalCost: 11.00, status: "active",
  },
  {
    id: "booking-2", spotId: "ps-3", userId: "1",
    startTime: new Date(Date.now() - 2 * 24 * 3600 * 1000).toISOString(), // 2 days ago
    endTime: new Date(Date.now() - (2 * 24 * 3600 * 1000 - 2 * 3600 * 1000)).toISOString(),
    spotName: "Seaside Parking", totalCost: 14.00, status: "completed",
  },
  {
    id: "booking-3", spotId: "ps-4", userId: "1",
    startTime: new Date(Date.now() + 24 * 3600 * 1000).toISOString(), // tomorrow
    endTime: new Date(Date.now() + (24 * 3600 * 1000 + 2 * 3600 * 1000)).toISOString(),
    spotName: "Tech Center Parkade", totalCost: 9.00, status: "active",
  },
  {
    id: "booking-4", spotId: "ps-1", userId: "1",
    startTime: new Date(Date.now() - 5 * 24 * 3600 * 1000).toISOString(),
    endTime: new Date(Date.now() - (5 * 24 * 3600 * 1000 - 3 * 3600 * 1000)).toISOString(),
    spotName: "Downtown Garage", totalCost: 16.50, status: "completed",
  },
  {
    id: "booking-5", spotId: "ps-5", userId: "1",
    startTime: new Date(Date.now() - 7 * 24 * 3600 * 1000).toISOString(),
    endTime: new Date(Date.now() - (7 * 24 * 3600 * 1000 - 1 * 3600 * 1000)).toISOString(),
    spotName: "Mall of Metropolis Lot", totalCost: 2.00, status: "cancelled",
  },
];

export default function BookingsPage() {
  const [bookings, setBookings] = useState<Booking[]>(mockBookings);
  const [searchTerm, setSearchTerm] = useState("");
  const [sortBy, setSortBy] = useState("date_desc");
  
  const [cancelModalOpen, setCancelModalOpen] = useState(false);
  const [extendModalOpen, setExtendModalOpen] = useState(false);
  const [selectedBooking, setSelectedBooking] = useState<Booking | null>(null);

  // Update booking status based on time
  useEffect(() => {
    const interval = setInterval(() => {
      setBookings(prevBookings => 
        prevBookings.map(b => {
          if (b.status === 'active' && new Date(b.endTime) < new Date()) {
            return { ...b, status: 'completed' };
          }
          return b;
        })
      );
    }, 60000); // Check every minute
    return () => clearInterval(interval);
  }, []);

  const filteredAndSortedBookings = useMemo(() => {
    return bookings
      .filter(b => b.spotName.toLowerCase().includes(searchTerm.toLowerCase()))
      .sort((a, b) => {
        switch (sortBy) {
          case "date_asc": return new Date(a.startTime).getTime() - new Date(b.startTime).getTime();
          case "date_desc": return new Date(b.startTime).getTime() - new Date(a.startTime).getTime();
          case "cost_asc": return a.totalCost - b.totalCost;
          case "cost_desc": return b.totalCost - a.totalCost;
          default: return 0;
        }
      });
  }, [bookings, searchTerm, sortBy]);

  const activeBookings = filteredAndSortedBookings.filter(b => b.status === "active");
  const historyBookings = filteredAndSortedBookings.filter(b => b.status === "completed" || b.status === "cancelled");

  const handleOpenCancelModal = (booking: Booking) => {
    setSelectedBooking(booking);
    setCancelModalOpen(true);
  };
  
  const handleOpenExtendModal = (booking: Booking) => {
    setSelectedBooking(booking);
    setExtendModalOpen(true);
  };
  
  const handleCancelBooking = (reason: string) => {
    if (!selectedBooking) return;
    console.log(`Cancelling booking ${selectedBooking.id}. Reason: ${reason}`);
    setBookings(bookings.map(b => b.id === selectedBooking.id ? { ...b, status: 'cancelled' } : b));
    setCancelModalOpen(false);
    setSelectedBooking(null);
  };

  const handleExtendBooking = (hours: number) => {
    if (!selectedBooking) return;
    console.log(`Extending booking ${selectedBooking.id} by ${hours} hours.`);
    const newEndTime = new Date(new Date(selectedBooking.endTime).getTime() + hours * 3600 * 1000);
    const costPerHour = selectedBooking.totalCost / ((new Date(selectedBooking.endTime).getTime() - new Date(selectedBooking.startTime).getTime()) / 3600000);
    const addedCost = costPerHour * hours;
    
    setBookings(bookings.map(b => b.id === selectedBooking.id ? { 
        ...b, 
        endTime: newEndTime.toISOString(),
        totalCost: b.totalCost + addedCost
    } : b));

    setExtendModalOpen(false);
    setSelectedBooking(null);
  };


  const renderBookingList = (list: Booking[]) => {
    if (list.length === 0) {
      return (
        <Card className="flex flex-col items-center justify-center p-12 text-center col-span-full">
            <CardHeader>
                <div className="mx-auto bg-secondary p-3 rounded-full">
                    <Bookmark className="h-8 w-8 text-muted-foreground" />
                </div>
                <CardTitle className="mt-4 font-headline">No Bookings Found</CardTitle>
            </CardHeader>
            <CardContent>
                <CardDescription>No bookings match your current filters. Try adjusting them.</CardDescription>
            </CardContent>
        </Card>
      );
    }
    return list.map(booking => (
      <BookingCard 
        key={booking.id} 
        booking={booking} 
        onCancel={handleOpenCancelModal}
        onExtend={handleOpenExtendModal}
      />
    ));
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center gap-4">
        <Bookmark className="h-8 w-8 text-primary" />
        <div>
          <h1 className="text-2xl font-bold font-headline">Booking Management</h1>
          <p className="text-muted-foreground">View, manage, and track all your parking bookings.</p>
        </div>
      </div>
      
      <div className="grid gap-6 lg:grid-cols-3">
        <div className="lg:col-span-2 space-y-6">
            <Card>
                <CardHeader className="flex-row items-center justify-between">
                    <div>
                        <CardTitle className="font-headline flex items-center gap-2"><SlidersHorizontal className="h-5 w-5"/>Filter & Sort</CardTitle>
                        <CardDescription>Find specific bookings quickly.</CardDescription>
                    </div>
                </CardHeader>
                <CardContent className="flex flex-col md:flex-row gap-4">
                    <div className="relative flex-grow">
                        <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
                        <Input 
                            placeholder="Search by location..." 
                            className="pl-10" 
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                        />
                    </div>
                    <Select value={sortBy} onValueChange={setSortBy}>
                        <SelectTrigger className="w-full md:w-[180px]">
                            <SelectValue placeholder="Sort by" />
                        </SelectTrigger>
                        <SelectContent>
                            <SelectItem value="date_desc">Date (Newest)</SelectItem>
                            <SelectItem value="date_asc">Date (Oldest)</SelectItem>
                            <SelectItem value="cost_desc">Cost (High-Low)</SelectItem>
                            <SelectItem value="cost_asc">Cost (Low-High)</SelectItem>
                        </SelectContent>
                    </Select>
                </CardContent>
            </Card>

            <Tabs defaultValue="active">
                <TabsList className="grid w-full grid-cols-2">
                    <TabsTrigger value="active">Active Bookings</TabsTrigger>
                    <TabsTrigger value="history">Booking History</TabsTrigger>
                </TabsList>
                <TabsContent value="active" className="mt-6">
                    <div className="grid gap-6 md:grid-cols-2">
                        {renderBookingList(activeBookings)}
                    </div>
                </TabsContent>
                <TabsContent value="history" className="mt-6">
                     <div className="grid gap-6 md:grid-cols-2">
                        {renderBookingList(historyBookings)}
                    </div>
                </TabsContent>
            </Tabs>
        </div>
        <div className="lg:col-span-1 space-y-6">
            <Card>
                <CardHeader>
                    <CardTitle className="font-headline flex items-center gap-2"><BarChart2 className="h-5 w-5"/>Summary</CardTitle>
                    <CardDescription>Your booking statistics at a glance.</CardDescription>
                </CardHeader>
                <CardContent>
                    <BookingSummary bookings={bookings} />
                </CardContent>
            </Card>
        </div>
      </div>
      
      {selectedBooking && (
        <>
            <CancelBookingModal 
                isOpen={cancelModalOpen}
                onClose={() => setCancelModalOpen(false)}
                onConfirm={handleCancelBooking}
                booking={selectedBooking}
            />
            <ExtendBookingModal
                isOpen={extendModalOpen}
                onClose={() => setExtendModalOpen(false)}
                onConfirm={handleExtendBooking}
                booking={selectedBooking}
            />
        </>
      )}
    </div>
  );
}
