"use client";

import { useState, useEffect } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Switch } from '@/components/ui/switch';
import { Label } from '@/components/ui/label';
import { Progress } from '@/components/ui/progress';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { BrainCircuit } from 'lucide-react';
import { useToast } from "@/hooks/use-toast";
import { federatedLearningSimulation } from '@/lib/actions';


export function FederatedLearningSection() {
    const [isSimulationEnabled, setIsSimulationEnabled] = useState(false);
    const [progress, setProgress] = useState(0);
    const [currentRound, setCurrentRound] = useState(0);
    const [lastSync, setLastSync] = useState<Date | null>(null);
    const { toast } = useToast();

    useEffect(() => {
        let interval: NodeJS.Timeout;
        if (isSimulationEnabled && currentRound < 10) {
            interval = setInterval(() => {
                setProgress(prev => {
                    if (prev >= 100) {
                        setCurrentRound(r => r + 1);
                        setLastSync(new Date());
                        return 0;
                    }
                    return prev + 10;
                });
            }, 500);
        } else if (currentRound === 10) {
            toast({ title: "Federated Learning Cycle Complete." });
        }
        return () => clearInterval(interval);
    }, [isSimulationEnabled, currentRound, toast]);

    const handleToggle = async (enabled: boolean) => {
        setIsSimulationEnabled(enabled);
        
        if (!enabled) {
            setProgress(0);
            setCurrentRound(0);
        }

        toast({
            title: 'Updating Preference...',
            description: `Federated learning simulation will be ${enabled ? 'enabled' : 'disabled'}.`,
        });
        
        const result = await federatedLearningSimulation(enabled);

        if (result.success) {
            toast({
                title: 'Preference Updated',
                description: result.message,
            });
        } else {
            toast({
                variant: "destructive",
                title: 'Update Failed',
                description: result.message,
            });
            setIsSimulationEnabled(!enabled);
        }
    };


    return (
        <Card>
            <CardHeader>
                <CardTitle className="font-headline">Federated Learning</CardTitle>
                <CardDescription>Control how your data is used to improve our services.</CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
                <div className="flex items-center space-x-4 rounded-lg border p-4">
                    <BrainCircuit className="h-6 w-6 text-primary" />
                    <div className="flex-1 space-y-1">
                        <Label htmlFor="federated-learning-toggle" className="text-base font-medium">
                        Enable Parking Pattern Optimization
                        </Label>
                        <p className="text-sm text-muted-foreground">
                        Contribute to a global model of parking availability trends without sharing your personal data.
                        </p>
                    </div>
                    <Switch
                        id="federated-learning-toggle"
                        checked={isSimulationEnabled}
                        onCheckedChange={handleToggle}
                        aria-label="Toggle federated learning simulation"
                    />
                </div>
                
                {isSimulationEnabled && (
                    <div className="space-y-4">
                        <div className="space-y-2">
                             <div className="flex justify-between text-sm font-medium">
                                <span>Training Progress</span>
                                <span>Round {currentRound}/10</span>
                            </div>
                            <Progress value={progress} className="w-full" />
                            <p className="text-xs text-muted-foreground text-center">{progress}% complete</p>
                        </div>

                        <div className="grid grid-cols-3 gap-4 text-center text-sm">
                            <div>
                                <p className="font-semibold">Noise Level</p>
                                <p className="text-muted-foreground">Medium</p>
                            </div>
                            <div>
                                <p className="font-semibold">Last Sync</p>
                                <p className="text-muted-foreground">{lastSync ? lastSync.toLocaleTimeString() : 'N/A'}</p>
                            </div>
                            <div>
                                <p className="font-semibold">Status</p>
                                <p className="text-muted-foreground">{currentRound === 10 ? 'Completed' : 'Running'}</p>
                            </div>
                        </div>
                    </div>
                )}

                <Accordion type="single" collapsible>
                    <AccordionItem value="item-1">
                        <AccordionTrigger>How does this protect my privacy?</AccordionTrigger>
                        <AccordionContent className="space-y-2 text-muted-foreground">
                        <p>Your phone learns from your parking patterns locally. Instead of sending your data, it sends an encrypted, anonymous summary of what it learned to our servers.</p>
                        <p>This summary is combined with thousands of others to build a global model, improving parking predictions for everyone, without us ever seeing your individual data.</p>
                        </AccordionContent>
                    </AccordionItem>
                </Accordion>
            </CardContent>
        </Card>
    );
}
