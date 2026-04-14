'use server';
/**
 * @fileOverview An AI-powered matching system to recommend photographers for shared orders.
 *
 * - recommendPhotographerForReferral - A function that suggests suitable photographers for a referral.
 * - RecommendPhotographerInput - The input type for the recommendation function.
 * - RecommendPhotographerOutput - The return type for the recommendation function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const PhotographerProfileSchema = z.object({
  id: z.string().describe('Unique identifier for the photographer.'),
  name: z.string().describe('Full name of the photographer.'),
  location: z
    .string()
    .describe('Primary city of operation (e.g., "Mumbai, India").'),
  specialties: z
    .array(z.string())
    .describe(
      'List of photography categories the photographer specializes in (e.g., ["Wedding", "Portraits"]).'
    ),
  rating: z.number().describe('The average rating from customer reviews.'),
  bio: z.string().describe('A short biography of the photographer.'),
});

const RecommendPhotographerInputSchema = z.object({
  bookingDetails: z.object({
    category: z
      .string()
      .describe('The primary category of the booked event (e.g., "Wedding").'),
    location: z
      .string()
      .describe(
        'The location of the event (e.g., "Udaipur, Rajasthan, India").'
      ),
    description: z
      .string()
      .describe(
        'A brief description of the event or photoshoot style (e.g., "A traditional 2-day wedding with modern portraits").'
      ),
  }),
  availablePhotographers: z
    .array(PhotographerProfileSchema)
    .describe(
      'A list of photographers who are available and potentially suitable.'
    ),
});
export type RecommendPhotographerInput = z.infer<
  typeof RecommendPhotographerInputSchema
>;

const RecommendPhotographerOutputSchema = z.object({
  recommendations: z
    .array(
      z.object({
        photographerId: z
          .string()
          .describe('The ID of the recommended photographer.'),
        reasoning: z
          .string()
          .describe(
            'A brief explanation for why this photographer is a good match.'
          ),
        matchScore: z
          .number()
          .describe(
            'A score from 0 to 100 indicating the quality of the match.'
          ),
      })
    )
    .describe(
      'A sorted list of recommended photographers, from best match to worst.'
    ),
});
export type RecommendPhotographerOutput = z.infer<
  typeof RecommendPhotographerOutputSchema
>;

export async function recommendPhotographerForReferral(
  input: RecommendPhotographerInput
): Promise<RecommendPhotographerOutput> {
  return recommendPhotographerFlow(input);
}

const recommendPhotographerPrompt = ai.definePrompt({
  name: 'recommendPhotographerPrompt',
  input: {schema: RecommendPhotographerInputSchema},
  output: {schema: RecommendPhotographerOutputSchema},
  prompt: `You are an intelligent AI agent for CaptureMemory, a photographer marketplace. Your task is to recommend the best photographers to take on a shared/referred booking.

Analyze the booking details provided and compare them against the list of available photographers. Your recommendation should be based on the following criteria, in order of importance:
1.  **Category Match:** The photographer's specialties must align with the booking's category. A wedding photographer for a wedding booking is a strong match.
2.  **Location Proximity:** The photographer should be based in or near the booking location.
3.  **Experience & Style:** The photographer's bio and specialties should indicate a good fit for the event's description and style.
4.  **Rating:** Higher-rated photographers are preferred.

For each available photographer, provide a match score and a brief reasoning. Return a sorted list of recommendations, with the best match first.

**Booking Details:**
-   **Category:** {{{bookingDetails.category}}}
-   **Location:** {{{bookingDetails.location}}}
-   **Description:** {{{bookingDetails.description}}}

**Available Photographers:**
{{#each availablePhotographers}}
-   **ID:** {{{id}}}
-   **Name:** {{{name}}}
-   **Location:** {{{location}}}
-   **Specialties:** {{#each specialties}}{{{this}}}{{#unless @last}}, {{/unless}}{{/each}}
-   **Rating:** {{{rating}}}
-   **Bio:** {{{bio}}}
---
{{/each}}

Please provide your recommendations in the specified JSON format.
`,
});

const recommendPhotographerFlow = ai.defineFlow(
  {
    name: 'recommendPhotographerFlow',
    inputSchema: RecommendPhotographerInputSchema,
    outputSchema: RecommendPhotographerOutputSchema,
  },
  async input => {
    const {output} = await recommendPhotographerPrompt(input);
    if (!output) {
      throw new Error('Failed to generate photographer recommendations.');
    }
    // Sort recommendations by matchScore descending
    output.recommendations.sort((a, b) => b.matchScore - a.matchScore);
    return output;
  }
);

    