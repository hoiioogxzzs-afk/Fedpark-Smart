"use client";

import { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle, CardFooter } from '@/components/ui/card';
import { Switch } from '@/components/ui/switch';
import { Label } from '@/components/ui/label';
import { Button } from '@/components/ui/button';
import { useToast } from '@/hooks/use-toast';
import { type NotificationPreferences } from '@/lib/definitions';
import { Separator } from '@/components/ui/separator';
import { Loader2 } from 'lucide-react';


const initialPrefs: NotificationPreferences = {
  bookings: { confirmation: true, reminders: true, cancellation: true },
  parking: { spotAvailability: false, priceChanges: false, favoriteSpots: true },
  federatedLearning: { trainingComplete: true, modelUpdates: false },
  account: { privacyReports: false, securityAlerts: true, paymentUpdates: true, accountChanges: true },
};

type CategoryKey = keyof NotificationPreferences;
type PreferenceKey<T extends CategoryKey> = keyof NotificationPreferences[T];

export function NotificationsSection() {
    const [preferences, setPreferences] = useState(initialPrefs);
    const [isLoading, setIsLoading] = useState(false);
    const { toast } = useToast();
    
    const handleToggle = <T extends CategoryKey>(category: T, key: PreferenceKey<T>, value: boolean) => {
        setPreferences(prev => ({
            ...prev,
            [category]: {
                ...prev[category],
                [key]: value
            }
        }));
    };

    const handleSave = () => {
        setIsLoading(true);
        console.log("Saving preferences:", preferences);
        setTimeout(() => {
            setIsLoading(false);
            toast({ title: "Notification preferences saved!" });
        }, 1000);
    }
    
    const renderSwitches = <T extends CategoryKey>(category: T) => {
        return Object.entries(preferences[category]).map(([key, value]) => (
            <div key={key} className="flex items-center justify-between">
                <Label htmlFor={`${category}-${key}`} className="capitalize">
                    {key.replace(/([A-Z])/g, ' $1')}
                </Label>
                <Switch
                    id={`${category}-${key}`}
                    checked={value}
                    onCheckedChange={(checked) => handleToggle(category, key as PreferenceKey<T>, checked)}
                />
            </div>
        ));
    };

    return (
        <Card>
            <CardHeader>
                <CardTitle className="font-headline">Notifications</CardTitle>
                <CardDescription>Choose how you want to be notified.</CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
                <div>
                    <h3 className="text-lg font-semibold mb-4">Bookings</h3>
                    <div className="space-y-4">{renderSwitches('bookings')}</div>
                </div>
                <Separator />
                <div>
                    <h3 className="text-lg font-semibold mb-4">Parking</h3>
                    <div className="space-y-4">{renderSwitches('parking')}</div>
                </div>
                 <Separator />
                <div>
                    <h3 className="text-lg font-semibold mb-4">Federated Learning</h3>
                    <div className="space-y-4">{renderSwitches('federatedLearning')}</div>
                </div>
                <Separator />
                <div>
                    <h3 className="text-lg font-semibold mb-4">Account</h3>
                    <div className="space-y-4">{renderSwitches('account')}</div>
                </div>
            </CardContent>
            <CardFooter>
                 <Button onClick={handleSave} disabled={isLoading}>
                    {isLoading ? <Loader2 className="animate-spin" /> : 'Save Preferences'}
                </Button>
            </CardFooter>
        </Card>
    );
}
