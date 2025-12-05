'use server';

/**
 * @fileOverview This file defines a Genkit flow to suggest a substitute faculty member based on expertise and availability.
 *
 * - suggestSubstituteFaculty - A function that suggests a substitute faculty member.
 * - SuggestSubstituteFacultyInput - The input type for the suggestSubstituteFaculty function.
 * - SuggestSubstituteFacultyOutput - The return type for the suggestSubstituteFaculty function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const SuggestSubstituteFacultyInputSchema = z.object({
  courseCode: z.string().describe('The course code for which a substitute is needed.'),
  originalFacultyId: z.string().describe('The ID of the originally assigned faculty member.'),
  timeslot: z.string().describe('The timeslot when the faculty is unavailable (e.g., Mon-10:00).'),
});
export type SuggestSubstituteFacultyInput = z.infer<typeof SuggestSubstituteFacultyInputSchema>;

const SuggestSubstituteFacultyOutputSchema = z.object({
  suggestedFacultyId: z.string().describe('The ID of the suggested substitute faculty member, or null if none found.'),
  reason: z.string().describe('The reason for the suggestion or why no substitute could be found.'),
});
export type SuggestSubstituteFacultyOutput = z.infer<typeof SuggestSubstituteFacultyOutputSchema>;

export async function suggestSubstituteFaculty(input: SuggestSubstituteFacultyInput): Promise<SuggestSubstituteFacultyOutput> {
  return suggestSubstituteFacultyFlow(input);
}

const prompt = ai.definePrompt({
  name: 'suggestSubstituteFacultyPrompt',
  input: {schema: SuggestSubstituteFacultyInputSchema},
  output: {schema: SuggestSubstituteFacultyOutputSchema},
  prompt: `You are an AI assistant designed to suggest substitute faculty members for university courses.

  Given that the original faculty member is unavailable for the course {{courseCode}} at the timeslot {{timeslot}}, find a suitable substitute faculty member.
  Consider the expertise of the faculty, and ensure they are not already teaching another course at the specified timeslot.

  Return the faculty ID of the suggested substitute faculty member.
  If no suitable substitute is found, return null for suggestedFacultyId and provide a reason in the reason field.
  `,
});

const suggestSubstituteFacultyFlow = ai.defineFlow(
  {
    name: 'suggestSubstituteFacultyFlow',
    inputSchema: SuggestSubstituteFacultyInputSchema,
    outputSchema: SuggestSubstituteFacultyOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
