"use client";

import { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Switch } from '@/components/ui/switch';
import { Label } from '@/components/ui/label';
import { useToast } from '@/hooks/use-toast';
import { AlertDialog, AlertDialogAction, AlertDialogCancel, AlertDialogContent, AlertDialogDescription, AlertDialogFooter, AlertDialogHeader, AlertDialogTitle, AlertDialogTrigger } from "@/components/ui/alert-dialog";

export function PrivacySecuritySection() {
    const [locationEnabled, setLocationEnabled] = useState(true);
    const { toast } = useToast();

    const handleExport = () => {
        toast({
            title: "Exporting Data...",
            description: "We've started processing your data. You'll receive an email with a download link shortly."
        });
    };

    return (
        <Card>
            <CardHeader>
                <CardTitle className="font-headline">Privacy & Security</CardTitle>
                <CardDescription>Manage your data and account security.</CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
                <div className="flex items-center justify-between rounded-lg border p-4">
                    <div>
                        <Label htmlFor="location-permission" className="font-medium">Location Permission</Label>
                        <p className="text-sm text-muted-foreground">Allow the app to access your location for nearby parking.</p>
                    </div>
                    <Switch
                        id="location-permission"
                        checked={locationEnabled}
                        onCheckedChange={setLocationEnabled}
                    />
                </div>
                
                <div className="flex items-center justify-between rounded-lg border p-4">
                     <div>
                        <Label className="font-medium">Export Your Data</Label>
                        <p className="text-sm text-muted-foreground">Download a copy of your account and booking data.</p>
                    </div>
                    <Button variant="outline" onClick={handleExport}>Export Data</Button>
                </div>
                
                <div className="flex items-center justify-between rounded-lg border border-destructive/50 p-4">
                    <div>
                        <Label className="font-medium text-destructive">Delete Account</Label>
                        <p className="text-sm text-muted-foreground">Permanently delete your account and all associated data.</p>
                    </div>
                     <AlertDialog>
                        <AlertDialogTrigger asChild>
                            <Button variant="destructive">Delete Account</Button>
                        </AlertDialogTrigger>
                        <AlertDialogContent>
                            <AlertDialogHeader>
                            <AlertDialogTitle>Are you absolutely sure?</AlertDialogTitle>
                            <AlertDialogDescription>
                                This action cannot be undone. This will permanently delete your
                                account and remove your data from our servers.
                            </AlertDialogDescription>
                            </AlertDialogHeader>
                            <AlertDialogFooter>
                            <AlertDialogCancel>Cancel</AlertDialogCancel>
                            <AlertDialogAction onClick={() => toast({ variant: "destructive", title: "Account Deletion Initiated" })}>
                                Continue
                            </AlertDialogAction>
                            </AlertDialogFooter>
                        </AlertDialogContent>
                    </AlertDialog>
                </div>
            </CardContent>
        </Card>
    );
}
