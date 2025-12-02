"use client";

import { useState } from 'react';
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
import { Label } from "@/components/ui/label";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import type { Booking } from '@/lib/definitions';
import { Clock } from 'lucide-react';

type ExtendBookingModalProps = {
  isOpen: boolean;
  onClose: () => void;
  onConfirm: (hours: number) => void;
  booking: Booking | null;
};

const extensionOptions = [
  { hours: 1, label: '1 Hour' },
  { hours: 2, label: '2 Hours' },
  { hours: 4, label: '4 Hours' },
];

export function ExtendBookingModal({ isOpen, onClose, onConfirm, booking }: ExtendBookingModalProps) {
  const [selectedHours, setSelectedHours] = useState('1');

  const handleConfirm = () => {
    onConfirm(Number(selectedHours));
  };
  
  if (!booking) return null;
  
  const costPerHour = booking.totalCost / ((new Date(booking.endTime).getTime() - new Date(booking.startTime).getTime()) / 3600000);
  const estimatedCost = costPerHour * Number(selectedHours);

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent>
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2"><Clock/>Extend Parking Time</DialogTitle>
          <DialogDescription>
            Select how long you'd like to extend your session at <span className="font-semibold text-foreground">{booking.spotName}</span>.
          </DialogDescription>
        </DialogHeader>
        <div className="py-4 space-y-4">
            <Label>Extension Duration</Label>
            <RadioGroup defaultValue="1" value={selectedHours} onValueChange={setSelectedHours}>
              {extensionOptions.map(opt => (
                <div key={opt.hours} className="flex items-center space-x-2">
                  <RadioGroupItem value={String(opt.hours)} id={`extend-${opt.hours}`} />
                  <Label htmlFor={`extend-${opt.hours}`}>{opt.label}</Label>
                </div>
              ))}
            </RadioGroup>
            <div className="text-sm text-muted-foreground pt-2">
                Estimated additional cost: <span className="font-semibold text-primary">${estimatedCost.toFixed(2)}</span>
            </div>
        </div>
        <DialogFooter>
          <DialogClose asChild>
            <Button variant="outline">Cancel</Button>
          </DialogClose>
          <Button onClick={handleConfirm}>Confirm Extension</Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
