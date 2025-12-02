"use client";

import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogFooter,
  DialogClose
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import type { ParkingSpot } from '@/lib/definitions';
import { DollarSign, Clock, MapPin } from 'lucide-react';

type BookingModalProps = {
  isOpen: boolean;
  onClose: () => void;
  onConfirm: () => void;
  spot: ParkingSpot | null;
};

export function BookingModal({ isOpen, onClose, onConfirm, spot }: BookingModalProps) {
  if (!spot) return null;

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent>
        <DialogHeader>
          <DialogTitle className="font-headline text-2xl">Confirm Booking</DialogTitle>
          <DialogDescription>
            You are about to book a spot at <span className="font-semibold text-foreground">{spot.name}</span>.
          </DialogDescription>
        </DialogHeader>
        <div className="py-4 space-y-4">
            <div className="flex items-center text-sm">
                <MapPin className="h-4 w-4 mr-2 text-muted-foreground"/>
                <span>{spot.address}</span>
            </div>
            <div className="flex items-center text-sm">
                <DollarSign className="h-4 w-4 mr-2 text-muted-foreground"/>
                <span><span className="font-semibold text-primary">${spot.rate.toFixed(2)}</span> per hour</span>
            </div>
            <div className="flex items-center text-sm">
                <Clock className="h-4 w-4 mr-2 text-muted-foreground"/>
                <span>Standard 1-hour booking. You can extend later.</span>
            </div>
        </div>
        <DialogFooter>
          <DialogClose asChild>
            <Button variant="outline">Cancel</Button>
          </DialogClose>
          <Button onClick={onConfirm} className="bg-accent hover:bg-accent/90">Confirm & Book</Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
