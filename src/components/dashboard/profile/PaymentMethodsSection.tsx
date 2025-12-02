"use client";

import { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Label } from "@/components/ui/label";
import { useToast } from "@/hooks/use-toast";
import type { PaymentMethod } from '@/lib/definitions';
import { PlusCircle, Trash2 } from 'lucide-react';
import Image from 'next/image';

const mockPaymentMethods: PaymentMethod[] = [
    { id: 'pm-1', type: 'visa', last4: '4242', expiry: '12/26', isDefault: true },
    { id: 'pm-2', type: 'mastercard', last4: '5555', expiry: '08/25', isDefault: false },
];

export function PaymentMethodsSection() {
    const [paymentMethods, setPaymentMethods] = useState(mockPaymentMethods);
    const { toast } = useToast();

    const handleSetDefault = (id: string) => {
        setPaymentMethods(paymentMethods.map(pm => ({ ...pm, isDefault: pm.id === id })));
        toast({ title: "Default payment method updated." });
    };

    const handleRemove = (id: string) => {
        setPaymentMethods(paymentMethods.filter(pm => pm.id !== id));
        toast({ title: "Payment method removed." });
    };
    
    const handleAdd = () => {
        // In a real app, this would open a modal with a form (e.g., Stripe Elements)
        toast({ title: "Add new card clicked (mock)." });
    }

    return (
        <Card>
            <CardHeader>
                <CardTitle className="font-headline">Payment Methods</CardTitle>
                <CardDescription>Manage your saved cards for quick booking.</CardDescription>
            </CardHeader>
            <CardContent>
                <div className="space-y-4">
                    <RadioGroup 
                        value={paymentMethods.find(pm => pm.isDefault)?.id} 
                        onValueChange={handleSetDefault}
                        className="space-y-4"
                    >
                        {paymentMethods.map(pm => (
                            <div key={pm.id} className="flex items-center justify-between rounded-md border p-4">
                                <div className="flex items-center space-x-4">
                                    <RadioGroupItem value={pm.id} id={pm.id} />
                                    <Label htmlFor={pm.id} className="flex items-center gap-3 cursor-pointer">
                                        <Image 
                                            src={`/${pm.type}.svg`} 
                                            alt={pm.type} 
                                            width={40} height={25} 
                                        />
                                        <span>**** **** **** {pm.last4}</span>
                                    </Label>
                                </div>
                                <div className="flex items-center gap-4 text-sm">
                                    <span className="text-muted-foreground">{pm.expiry}</span>
                                     {pm.isDefault && <div className="text-xs font-semibold text-primary rounded-full bg-primary/10 px-2 py-0.5">Default</div>}
                                    <Button variant="ghost" size="icon" className="h-8 w-8 text-muted-foreground hover:text-destructive" onClick={() => handleRemove(pm.id)}>
                                        <Trash2 className="h-4 w-4" />
                                    </Button>
                                </div>
                            </div>
                        ))}
                    </RadioGroup>
                    <Button variant="outline" onClick={handleAdd}>
                        <PlusCircle className="mr-2 h-4 w-4" />
                        Add New Card
                    </Button>
                </div>
            </CardContent>
        </Card>
    );
}
