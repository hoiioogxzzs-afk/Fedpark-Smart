"use client";

import { useState, useMemo, useEffect } from 'react';
import type { ParkingSpot } from '@/lib/definitions';
import { ScrollArea } from "@/components/ui/scroll-area";
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Separator } from '@/components/ui/separator';
import { ParkingSpotCard } from '../ParkingSpotCard';
import { ChevronsLeft, ChevronsRight, Search } from 'lucide-react';
import { cn } from '@/lib/utils';
import { parkingSpots as allParkingSpots } from '@/lib/data';

type SidebarProps = {
    spots: (ParkingSpot & { distance?: number })[];
    onSelectSpot: (spot: ParkingSpot | null) => void;
    selectedSpot: ParkingSpot | null;
    onBookNow: (spot: ParkingSpot) => void;
    onNavigate: (spot: ParkingSpot) => void;
    onFilterChange: (spots: ParkingSpot[]) => void;
    isOpen: boolean;
    setIsOpen: (isOpen: boolean) => void;
};

export function Sidebar({ spots, onSelectSpot, selectedSpot, onBookNow, onNavigate, onFilterChange, isOpen, setIsOpen }: SidebarProps) {
    const [searchTerm, setSearchTerm] = useState('');
    const [statusFilter, setStatusFilter] = useState('all');
    const [sortOption, setSortOption] = useState('distance');

    useEffect(() => {
        let filtered = allParkingSpots;

        if (searchTerm) {
            filtered = filtered.filter(s => 
                s.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                s.address.toLowerCase().includes(searchTerm.toLowerCase())
            );
        }

        if (statusFilter !== 'all') {
            filtered = filtered.filter(s => s.status === statusFilter);
        }

        onFilterChange(filtered);

    }, [searchTerm, statusFilter, onFilterChange]);


     const sortedSpots = useMemo(() => {
        return [...spots].sort((a, b) => {
            switch (sortOption) {
                case 'price_asc': return a.rate - b.rate;
                case 'price_desc': return b.rate - a.rate;
                case 'name': return a.name.localeCompare(b.name);
                case 'distance':
                default:
                    return (a.distance ?? Infinity) - (b.distance ?? Infinity);
            }
        });
    }, [spots, sortOption]);

    return (
        <aside className={cn(
            "bg-card border-r transition-all duration-300 ease-in-out flex flex-col z-20",
            isOpen ? 'w-full md:w-96' : 'w-0 md:w-12'
        )}>
             <Button 
                variant="ghost" 
                size="icon" 
                className="absolute top-1/2 -right-5 -translate-y-1/2 z-30 bg-card border rounded-full hidden md:flex"
                onClick={() => setIsOpen(!isOpen)}
             >
                {isOpen ? <ChevronsLeft /> : <ChevronsRight />}
            </Button>
            
            <div className={cn("p-4 space-y-4 transition-opacity", !isOpen && "opacity-0 pointer-events-none")}>
                <div className="relative">
                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
                    <Input 
                        placeholder="Search name or address..."
                        className="pl-10"
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                    />
                </div>
                <div className="grid grid-cols-2 gap-4">
                    <Select value={statusFilter} onValueChange={setStatusFilter}>
                        <SelectTrigger><SelectValue placeholder="Status" /></SelectTrigger>
                        <SelectContent>
                            <SelectItem value="all">All Statuses</SelectItem>
                            <SelectItem value="available">Available</SelectItem>
                            <SelectItem value="reserved">Reserved</SelectItem>
                            <SelectItem value="occupied">Occupied</SelectItem>
                        </SelectContent>
                    </Select>
                     <Select value={sortOption} onValueChange={setSortOption}>
                        <SelectTrigger><SelectValue placeholder="Sort by" /></SelectTrigger>
                        <SelectContent>
                            <SelectItem value="distance">Distance</SelectItem>
                            <SelectItem value="price_asc">Price (Low-High)</SelectItem>
                            <SelectItem value="price_desc">Price (High-Low)</SelectItem>
                             <SelectItem value="name">Name</SelectItem>
                        </SelectContent>
                    </Select>
                </div>
            </div>

            <Separator className={cn(!isOpen && "hidden")} />
            
            <div className={cn("p-4 text-sm font-medium text-muted-foreground transition-opacity", !isOpen && "opacity-0")}>
                Showing {sortedSpots.length} results
            </div>

            <ScrollArea className={cn("flex-1 transition-opacity", !isOpen && "opacity-0 pointer-events-none")}>
                <div className="space-y-3 p-4 pt-0">
                    {sortedSpots.map(spot => (
                        <ParkingSpotCard 
                            key={spot.id} 
                            spot={spot}
                            onBookNow={onBookNow}
                            onNavigate={onNavigate}
                            onSelect={onSelectSpot}
                            isSelected={selectedSpot?.id === spot.id}
                        />
                    ))}
                </div>
            </ScrollArea>
        </aside>
    );
}
