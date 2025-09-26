'use server';

/**
 * @fileOverview AI flow for generating a unique poem line.
 *
 * - generatePoemLine - A function that generates a poem line.
 * - GeneratePoemLineInput - The input type for the generatePoemLine function.
 * - GeneratePoemLineOutput - The return type for the generatePoemLine function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const GeneratePoemLineInputSchema = z.object({
  keyword: z.string().describe('Optional keyword to influence the poem line.').optional(),
});
export type GeneratePoemLineInput = z.infer<typeof GeneratePoemLineInputSchema>;

const GeneratePoemLineOutputSchema = z.object({
  line: z.string().describe('A unique line of poetry.'),
});
export type GeneratePoemLineOutput = z.infer<typeof GeneratePoemLineOutputSchema>;

export async function generatePoemLine(input: GeneratePoemLineInput): Promise<GeneratePoemLineOutput> {
  return generatePoemLineFlow(input);
}

const generatePoemLinePrompt = ai.definePrompt({
  name: 'generatePoemLinePrompt',
  input: {schema: GeneratePoemLineInputSchema},
  output: {schema: GeneratePoemLineOutputSchema},
  prompt: `You are a creative AI that generates unique and inspiring lines of poetry.  The poem line should be evocative and thought-provoking.

  {% if keyword %}The line should be influenced by the keyword: {{{keyword}}}.{% endif %}

  Generate a single line of poetry.`,
});

const generatePoemLineFlow = ai.defineFlow(
  {
    name: 'generatePoemLineFlow',
    inputSchema: GeneratePoemLineInputSchema,
    outputSchema: GeneratePoemLineOutputSchema,
  },
  async input => {
    const {output} = await generatePoemLinePrompt(input);
    return output!;
  }
);
