'use server';
/**
 * @fileOverview An AI assistant that generates descriptive content for photographers.
 *
 * - generatePhotographerContent - A function that handles the content generation process.
 * - PhotographerContentGeneratorInput - The input type for the generatePhotographerContent function.
 * - PhotographerContentGeneratorOutput - The return type for the generatePhotographerContent function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const PhotographerContentGeneratorInputSchema = z.object({
  topic: z
    .string()
    .describe(
      'The topic for which to generate content (e.g., "Photographer Profile Description", "Wedding Package Details", "Event Photography Description").'
    ),
  keywords: z
    .string()
    .describe(
      'Comma-separated keywords or phrases relevant to the content (e.g., "natural light, candid moments, vibrant colors" for a profile, or "full-day coverage, album, online gallery" for a package).'
    ),
});
export type PhotographerContentGeneratorInput = z.infer<
  typeof PhotographerContentGeneratorInputSchema
>;

const PhotographerContentGeneratorOutputSchema = z.object({
  generatedContent: z
    .string()
    .describe('The professionally generated descriptive text.'),
});
export type PhotographerContentGeneratorOutput = z.infer<
  typeof PhotographerContentGeneratorOutputSchema
>;

export async function generatePhotographerContent(
  input: PhotographerContentGeneratorInput
): Promise<PhotographerContentGeneratorOutput> {
  return generatePhotographerContentFlow(input);
}

const generatePhotographerContentPrompt = ai.definePrompt({
  name: 'generatePhotographerContentPrompt',
  input: {schema: PhotographerContentGeneratorInputSchema},
  output: {schema: PhotographerContentGeneratorOutputSchema},
  prompt: `You are an AI assistant specialized in writing compelling marketing copy for photographers.
Your task is to generate professional and appealing descriptive text for a photographer's profile or service package based on the provided topic and keywords.
The content should be engaging, highlight key aspects, and entice potential customers.
Keep it concise and focused.

Topic: {{{topic}}}
Keywords: {{{keywords}}}

Please generate the descriptive text, formatted as a clear paragraph or bullet points if appropriate.`,
});

const generatePhotographerContentFlow = ai.defineFlow(
  {
    name: 'generatePhotographerContentFlow',
    inputSchema: PhotographerContentGeneratorInputSchema,
    outputSchema: PhotographerContentGeneratorOutputSchema,
  },
  async input => {
    const {output} = await generatePhotographerContentPrompt(input);
    return output!;
  }
);
