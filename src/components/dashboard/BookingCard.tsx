"use client";

import { useState, useEffect } from 'react';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import type { Booking } from "@/lib/definitions";
import { Clock, Ban, CheckCircle, Navigation, Repeat, PlusCircle } from "lucide-react";
import { cn } from '@/lib/utils';

type BookingCardProps = {
  booking: Booking;
  onCancel: (booking: Booking) => void;
  onExtend: (booking: Booking) => void;
};

const Countdown = ({ endTime }: { endTime: string }) => {
  const calculateTimeLeft = () => {
    const difference = +new Date(endTime) - +new Date();
    let timeLeft = { hours: 0, minutes: 0, seconds: 0 };

    if (difference > 0) {
      timeLeft = {
        hours: Math.floor((difference / (1000 * 60 * 60)) % 24),
        minutes: Math.floor((difference / 1000 / 60) % 60),
        seconds: Math.floor((difference / 1000) % 60),
      };
    }
    return timeLeft;
  };

  const [timeLeft, setTimeLeft] = useState(calculateTimeLeft());

  useEffect(() => {
    const timer = setTimeout(() => setTimeLeft(calculateTimeLeft()), 1000);
    return () => clearTimeout(timer);
  });

  return (
    <span className="font-mono text-sm text-primary">
        {String(timeLeft.hours).padStart(2, '0')}:
        {String(timeLeft.minutes).padStart(2, '0')}:
        {String(timeLeft.seconds).padStart(2, '0')}
    </span>
  );
};

const statusConfig = {
    active: {
        icon: Clock,
        badgeClass: 'bg-green-100 text-green-800 border-green-200',
        text: 'Active',
    },
    completed: {
        icon: CheckCircle,
        badgeClass: 'bg-blue-100 text-blue-800 border-blue-200',
        text: 'Completed',
    },
    cancelled: {
        icon: Ban,
        badgeClass: 'bg-red-100 text-red-800 border-red-200',
        text: 'Cancelled',
    }
}

export function BookingCard({ booking, onCancel, onExtend }: BookingCardProps) {
  const { spotName, startTime, endTime, totalCost, status } = booking;
  const { icon: StatusIcon, badgeClass, text: statusText } = statusConfig[status];

  const isUpcoming = new Date(startTime) > new Date();

  return (
    <Card className="flex flex-col">
      <CardHeader>
        <div className="flex justify-between items-start">
          <CardTitle className="font-headline text-lg">{spotName}</CardTitle>
          <Badge className={cn("capitalize", badgeClass)}>
            <StatusIcon className="h-3 w-3 mr-1" />
            {statusText}
          </Badge>
        </div>
        <CardDescription>
          {new Date(startTime).toLocaleString([], { year: 'numeric', month: 'short', day: 'numeric', hour: '2-digit', minute: '2-digit' })}
        </CardDescription>
      </CardHeader>
      <CardContent className="flex-grow space-y-4">
        <div className="flex justify-between items-center text-sm">
          <span className="text-muted-foreground">Ends</span>
          <span className="font-medium">{new Date(endTime).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</span>
        </div>
        <div className="flex justify-between items-center text-sm">
          <span className="text-muted-foreground">Total Cost</span>
          <span className="font-semibold text-primary">${totalCost.toFixed(2)}</span>
        </div>
        {status === 'active' && !isUpcoming && (
           <div className="flex justify-between items-center text-sm">
                <span className="text-muted-foreground">Time Left</span>
                <Countdown endTime={endTime} />
            </div>
        )}
         {isUpcoming && status === 'active' && (
           <div className="flex justify-between items-center text-sm">
                <span className="text-muted-foreground">Starts in</span>
                <Countdown endTime={startTime} />
            </div>
        )}
      </CardContent>
      <CardFooter className="grid grid-cols-2 gap-2">
        {status === 'active' && (
          <>
            <Button variant="outline" size="sm" onClick={() => onExtend(booking)}>
              <PlusCircle /> Extend
            </Button>
            <Button variant="destructive" size="sm" onClick={() => onCancel(booking)}>
              <Ban /> Cancel
            </Button>
          </>
        )}
        {status === 'completed' && (
            <Button size="sm" className="col-span-2">
                <Repeat /> Rebook
            </Button>
        )}
         {(status === 'completed' || status === 'active') && (
            <Button variant="secondary" size="sm" className="col-span-2">
                <Navigation /> Get Directions
            </Button>
        )}
      </CardFooter>
    </Card>
  );
}
