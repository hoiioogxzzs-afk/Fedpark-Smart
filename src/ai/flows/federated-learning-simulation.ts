'use server';

/**
 * @fileOverview A flow that simulates federated learning for parking availability trends.
 *
 * - federatedLearningSimulation - A function that enables or disables the federated learning simulation.
 * - FederatedLearningSimulationInput - The input type for the federatedLearningSimulation function.
 * - FederatedLearningSimulationOutput - The return type for the federatedLearningSimulation function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const FederatedLearningSimulationInputSchema = z.object({
  enableSimulation: z.boolean().describe('Whether to enable or disable the federated learning simulation.'),
});
export type FederatedLearningSimulationInput = z.infer<typeof FederatedLearningSimulationInputSchema>;

const FederatedLearningSimulationOutputSchema = z.object({
  message: z.string().describe('A message indicating the status of the federated learning simulation.'),
});
export type FederatedLearningSimulationOutput = z.infer<typeof FederatedLearningSimulationOutputSchema>;

export async function federatedLearningSimulation(input: FederatedLearningSimulationInput): Promise<FederatedLearningSimulationOutput> {
  return federatedLearningSimulationFlow(input);
}

const prompt = ai.definePrompt({
  name: 'federatedLearningSimulationPrompt',
  input: {schema: FederatedLearningSimulationInputSchema},
  output: {schema: FederatedLearningSimulationOutputSchema},
  prompt: `You are a helpful assistant that confirms whether the federated learning simulation is enabled or disabled.\n\nRespond with a message indicating the status of the federated learning simulation based on the user's input.\n\nEnable Simulation: {{{enableSimulation}}}`,
});

const federatedLearningSimulationFlow = ai.defineFlow(
  {
    name: 'federatedLearningSimulationFlow',
    inputSchema: FederatedLearningSimulationInputSchema,
    outputSchema: FederatedLearningSimulationOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
