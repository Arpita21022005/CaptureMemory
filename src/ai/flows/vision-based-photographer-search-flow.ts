'use server';
/**
 * @fileOverview A Genkit flow for interpreting a customer's photoshoot vision
 * and extracting relevant keywords and preferences for photographer search.
 *
 * - searchPhotographersByVision - A function that handles the vision-based photographer search process.
 * - VisionBasedPhotographerSearchInput - The input type for the searchPhotographersByVision function.
 * - VisionBasedPhotographerSearchOutput - The return type for the searchPhotographersByVision function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const VisionBasedPhotographerSearchInputSchema = z.object({
  photoshootDescription: z
    .string()
    .describe(
      'A natural language description of the customer\'s ideal photoshoot (e.g., \'a vibrant outdoor engagement shoot with a natural, candid style near the beach\').'
    ),
});
export type VisionBasedPhotographerSearchInput = z.infer<
  typeof VisionBasedPhotographerSearchInputSchema
>;

const VisionBasedPhotographerSearchOutputSchema = z.object({
  recommendedKeywords: z
    .array(z.string())
    .describe(
      'A list of keywords extracted from the description, representing key elements of the photoshoot.'
    ),
  preferredStyle: z
    .string()
    .describe(
      'The dominant photography style preferred by the customer (e.g., \'natural\', \'candid\', \'vibrant\', \'moody\', \'fine art\').'
    ),
  preferredLocationType: z
    .string()
    .describe(
      'The type of location preferred (e.g., \'beach\', \'urban\', \'forest\', \'studio\', \'historic venue\').'
    ),
  photoshootType: z
    .string()
    .describe(
      'The specific type of photoshoot (e.g., \'engagement\', \'wedding\', \'portrait\', \'family\', \'commercial\').'
    ),
  reasoning: z
    .string()
    .describe(
      'An explanation of how the description was interpreted to derive the keywords and preferences.'
    ),
});
export type VisionBasedPhotographerSearchOutput = z.infer<
  typeof VisionBasedPhotographerSearchOutputSchema
>;

export async function searchPhotographersByVision(
  input: VisionBasedPhotographerSearchInput
): Promise<VisionBasedPhotographerSearchOutput> {
  return visionBasedPhotographerSearchFlow(input);
}

const prompt = ai.definePrompt({
  name: 'visionBasedPhotographerSearchPrompt',
  input: {schema: VisionBasedPhotographerSearchInputSchema},
  output: {schema: VisionBasedPhotographerSearchOutputSchema},
  prompt: `You are an expert photoshoot vision interpreter. Your task is to analyze a customer's natural language description of their ideal photoshoot and extract key elements to help find the perfect photographer and package.

Based on the following photoshoot description, identify:
-   A list of core keywords (e.g., 'outdoor', 'engagement', 'candid', 'beach', 'golden hour').
-   The dominant preferred photography style (e.g., 'natural', 'candid', 'vibrant', 'moody', 'documentary', 'fine art', 'dramatic').
-   The preferred location type (e.g., 'beach', 'urban', 'forest', 'studio', 'historic venue', 'mountainside').
-   The specific type of photoshoot (e.g., 'engagement', 'wedding', 'portrait', 'family', 'maternity', 'commercial').
-   Provide a brief reasoning for your interpretation.

Photoshoot Description: {{{photoshootDescription}}}`,
});

const visionBasedPhotographerSearchFlow = ai.defineFlow(
  {
    name: 'visionBasedPhotographerSearchFlow',
    inputSchema: VisionBasedPhotographerSearchInputSchema,
    outputSchema: VisionBasedPhotographerSearchOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    if (!output) {
      throw new Error('Failed to generate output from prompt.');
    }
    return output;
  }
);
