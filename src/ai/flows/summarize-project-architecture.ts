'use server';
/**
 * @fileOverview A Genkit flow to summarize the architecture of a project.
 *
 * - summarizeProjectArchitecture - A function that takes a project description and returns a summary of its architecture.
 * - SummarizeProjectArchitectureInput - The input type for the summarizeProjectArchitecture function.
 * - SummarizeProjectArchitectureOutput - The return type for the summarizeProjectArchitecture function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const SummarizeProjectArchitectureInputSchema = z.object({
  projectDescription: z
    .string()
    .describe('A detailed description of the project, its goals, and the technologies used.'),
});
export type SummarizeProjectArchitectureInput = z.infer<typeof SummarizeProjectArchitectureInputSchema>;

const SummarizeProjectArchitectureOutputSchema = z.object({
  summary: z
    .string()
    .describe('A concise summary of the project architecture, including key components and technologies.'),
});
export type SummarizeProjectArchitectureOutput = z.infer<typeof SummarizeProjectArchitectureOutputSchema>;

export async function summarizeProjectArchitecture(
  input: SummarizeProjectArchitectureInput
): Promise<SummarizeProjectArchitectureOutput> {
  return summarizeProjectArchitectureFlow(input);
}

const summarizeProjectArchitecturePrompt = ai.definePrompt({
  name: 'summarizeProjectArchitecturePrompt',
  input: {schema: SummarizeProjectArchitectureInputSchema},
  output: {schema: SummarizeProjectArchitectureOutputSchema},
  prompt: `You are an expert software architect. Given the following project description, provide a concise summary of its architecture, including key components and technologies.\n\nProject Description: {{{projectDescription}}}`,
});

const summarizeProjectArchitectureFlow = ai.defineFlow(
  {
    name: 'summarizeProjectArchitectureFlow',
    inputSchema: SummarizeProjectArchitectureInputSchema,
    outputSchema: SummarizeProjectArchitectureOutputSchema,
  },
  async input => {
    const {output} = await summarizeProjectArchitecturePrompt(input);
    return output!;
  }
);
