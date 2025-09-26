'use server';
/**
 * @fileOverview A flow to generate a poem line incorporating a user-provided keyword or mood.
 *
 * - incorporateKeywordInLine - A function that generates a poem line with keyword influence.
 * - IncorporateKeywordInLineInput - The input type for the incorporateKeywordInLine function.
 * - IncorporateKeywordInLineOutput - The return type for the incorporateKeywordInLine function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const IncorporateKeywordInLineInputSchema = z.object({
  keyword: z
    .string()
    .describe('A keyword or mood to influence the poem line generation.')
    .optional(),
});
export type IncorporateKeywordInLineInput = z.infer<
  typeof IncorporateKeywordInLineInputSchema
>;

const IncorporateKeywordInLineOutputSchema = z.object({
  line: z.string().describe('A generated poem line.'),
});
export type IncorporateKeywordInLineOutput = z.infer<
  typeof IncorporateKeywordInLineOutputSchema
>;

export async function incorporateKeywordInLine(
  input: IncorporateKeywordInLineInput
): Promise<IncorporateKeywordInLineOutput> {
  return incorporateKeywordInLineFlow(input);
}

const prompt = ai.definePrompt({
  name: 'incorporateKeywordInLinePrompt',
  input: {schema: IncorporateKeywordInLineInputSchema},
  output: {schema: IncorporateKeywordInLineOutputSchema},
  prompt: `You are a poet. Generate a single line of a poem.

  {% if keyword %} The poem line should reflect the following keyword/mood: {{{keyword}}} {% endif %}
  `,
});

const incorporateKeywordInLineFlow = ai.defineFlow(
  {
    name: 'incorporateKeywordInLineFlow',
    inputSchema: IncorporateKeywordInLineInputSchema,
    outputSchema: IncorporateKeywordInLineOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
