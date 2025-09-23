// src/ai/flows/suggest-ai-integrations.ts
'use server';

/**
 * @fileOverview This file defines a Genkit flow for suggesting AI integrations relevant to a given service.
 *
 * - suggestAIIntegrations - A function that takes a service description and returns AI integration suggestions.
 * - SuggestAIIntegrationsInput - The input type for the suggestAIIntegrations function.
 * - SuggestAIIntegrationsOutput - The return type for the suggestAIIntegrations function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const SuggestAIIntegrationsInputSchema = z.object({
  serviceDescription: z
    .string()
    .describe('A description of the service for which AI integrations are being suggested.'),
});
export type SuggestAIIntegrationsInput = z.infer<
  typeof SuggestAIIntegrationsInputSchema
>;

const SuggestAIIntegrationsOutputSchema = z.object({
  suggestions: z
    .array(z.string())
    .describe('A list of AI integration suggestions relevant to the service.'),
});
export type SuggestAIIntegrationsOutput = z.infer<
  typeof SuggestAIIntegrationsOutputSchema
>;

export async function suggestAIIntegrations(
  input: SuggestAIIntegrationsInput
): Promise<SuggestAIIntegrationsOutput> {
  return suggestAIIntegrationsFlow(input);
}

const prompt = ai.definePrompt({
  name: 'suggestAIIntegrationsPrompt',
  input: {schema: SuggestAIIntegrationsInputSchema},
  output: {schema: SuggestAIIntegrationsOutputSchema},
  prompt: `You are an AI integration expert. Given a description of a service, you will suggest a few relevant AI integrations.

Service Description: {{{serviceDescription}}}

Suggestions:`,
});

const suggestAIIntegrationsFlow = ai.defineFlow(
  {
    name: 'suggestAIIntegrationsFlow',
    inputSchema: SuggestAIIntegrationsInputSchema,
    outputSchema: SuggestAIIntegrationsOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
