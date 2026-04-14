'use server';
/**
 * @fileOverview This file implements a Genkit flow for summarizing photographer reviews.
 *
 * - summarizePhotographerReviews - A function that handles the generation of a summary from an array of reviews.
 * - PhotographerReviewSummaryInput - The input type for the summarizePhotographerReviews function.
 * - PhotographerReviewSummaryOutput - The return type for the summarizePhotographerReviews function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const PhotographerReviewSummaryInputSchema = z.object({
  reviews: z
    .array(z.string())
    .describe("An array of customer reviews for a photographer."),
});
export type PhotographerReviewSummaryInput = z.infer<
  typeof PhotographerReviewSummaryInputSchema
>;

const PhotographerReviewSummaryOutputSchema = z.object({
  summary: z
    .string()
    .describe(
      "A concise summary of the photographer's reviews, highlighting key themes, common feedback, and overall sentiment."
    ),
});
export type PhotographerReviewSummaryOutput = z.infer<
  typeof PhotographerReviewSummaryOutputSchema
>;

export async function summarizePhotographerReviews(
  input: PhotographerReviewSummaryInput
): Promise<PhotographerReviewSummaryOutput> {
  return photographerReviewSummaryFlow(input);
}

const summarizePhotographerReviewsPrompt = ai.definePrompt({
  name: 'summarizePhotographerReviewsPrompt',
  input: {schema: PhotographerReviewSummaryInputSchema},
  output: {schema: PhotographerReviewSummaryOutputSchema},
  prompt: `You are an AI assistant tasked with summarizing customer reviews for a photographer. Your goal is to provide a concise summary that highlights key themes, common feedback (both positive and negative), and the overall sentiment expressed in the reviews. Focus on aspects like professionalism, quality of work, communication, punctuality, and overall customer experience.
Return the summary as a JSON object with a single 'summary' field.

Customer Reviews:
{{#each reviews}}
- {{{this}}}
{{/each}}`,
});

const photographerReviewSummaryFlow = ai.defineFlow(
  {
    name: 'photographerReviewSummaryFlow',
    inputSchema: PhotographerReviewSummaryInputSchema,
    outputSchema: PhotographerReviewSummaryOutputSchema,
  },
  async input => {
    const {output} = await summarizePhotographerReviewsPrompt(input);
    return output!;
  }
);
