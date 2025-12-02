"use client";

import { useState } from 'react';
import { Switch } from '@/components/ui/switch';
import { Label } from '@/components/ui/label';
import { useToast } from '@/hooks/use-toast';
import { federatedLearningSimulation } from '@/lib/actions';
import { BrainCircuit } from 'lucide-react';

export function FederatedLearningToggle() {
  const [isSimulationEnabled, setIsSimulationEnabled] = useState(false);
  const { toast } = useToast();

  const handleToggle = async (enabled: boolean) => {
    setIsSimulationEnabled(enabled);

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
        // revert state on failure
        setIsSimulationEnabled(!enabled);
    }
  };

  return (
    <div className="flex items-center space-x-4 rounded-lg border p-4">
      <BrainCircuit className="h-6 w-6 text-primary" />
      <div className="flex-1 space-y-1">
        <Label htmlFor="federated-learning-toggle" className="text-base font-medium font-headline">
          Federated Learning Simulation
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
  );
}
