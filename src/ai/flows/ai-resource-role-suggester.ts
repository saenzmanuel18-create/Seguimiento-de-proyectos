'use server';
/**
 * @fileOverview An AI agent that suggests team roles and estimated individual counts for a new project.
 *
 * - aiResourceRoleSuggester - A function that handles the resource and role suggestion process.
 * - AiResourceRoleSuggesterInput - The input type for the aiResourceRoleSuggester function.
 * - AiResourceRoleSuggesterOutput - The return type for the aiResourceRoleSuggester function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const AiResourceRoleSuggesterInputSchema = z.object({
  projectDescription: z
    .string()
    .describe('A detailed description of the new project.'),
  projectComplexity: z
    .string()
    .describe(
      'The complexity of the project (e.g., "low", "medium", "high", or a descriptive text).'
    ),
});
export type AiResourceRoleSuggesterInput = z.infer<
  typeof AiResourceRoleSuggesterInputSchema
>;

const AiResourceRoleSuggesterOutputSchema = z.object({
  suggestedRoles: z.array(
    z.object({
      roleName: z.string().describe('The name of the suggested role.'),
      estimatedCount: z
        .number()
        .int()
        .positive()
        .describe('The estimated number of individuals needed for this role.'),
      description: z
        .string()
        .describe('A brief description of the role\u0027s responsibilities for this project.'),
    })
  ),
  overallRecommendation: z
    .string()
    .describe(
      'An overall recommendation or summary regarding the team composition and resource allocation.'
    ),
});
export type AiResourceRoleSuggesterOutput = z.infer<
  typeof AiResourceRoleSuggesterOutputSchema
>;

export async function aiResourceRoleSuggester(
  input: AiResourceRoleSuggesterInput
): Promise<AiResourceRoleSuggesterOutput> {
  return aiResourceRoleSuggesterFlow(input);
}

const prompt = ai.definePrompt({
  name: 'aiResourceRoleSuggesterPrompt',
  input: {schema: AiResourceRoleSuggesterInputSchema},
  output: {schema: AiResourceRoleSuggesterOutputSchema},
  prompt: `You are an expert project resource and role planner. Your task is to suggest the types of team roles and the estimated number of individuals needed for a new project, based on its description and complexity.

Project Description: {{{projectDescription}}}
Project Complexity: {{{projectComplexity}}}

Consider the project's scope, deliverables, and the stated complexity to provide a comprehensive team structure. For each role, provide a brief description of their responsibilities specific to this project.
Finally, provide an overall recommendation or summary regarding the team composition and resource allocation.`,
});

const aiResourceRoleSuggesterFlow = ai.defineFlow(
  {
    name: 'aiResourceRoleSuggesterFlow',
    inputSchema: AiResourceRoleSuggesterInputSchema,
    outputSchema: AiResourceRoleSuggesterOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
