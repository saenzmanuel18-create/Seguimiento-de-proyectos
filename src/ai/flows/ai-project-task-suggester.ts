'use server';
/**
 * @fileOverview A Genkit flow for an AI-powered task and resource assistant.
 *
 * - suggestProjectTasks - A function that suggests tasks and sub-tasks for a new project based on its description.
 * - AiProjectTaskSuggesterInput - The input type for the suggestProjectTasks function.
 * - AiProjectTaskSuggesterOutput - The return type for the suggestProjectTasks function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const TaskSchema = z.object({
  name: z.string().describe('The name of the task.'),
  description: z.string().describe('A detailed description of the task.'),
  subtasks: z
    .array(
      z.object({
        name: z.string().describe('The name of the sub-task.'),
        description: z.string().describe('A detailed description of the sub-task.'),
      })
    )
    .describe('A list of detailed sub-tasks required to complete the main task.'),
});

const AiProjectTaskSuggesterInputSchema = z.object({
  projectDescription: z
    .string()
    .describe(
      'A high-level description of the new project for which tasks need to be suggested.'
    ),
});
export type AiProjectTaskSuggesterInput = z.infer<
  typeof AiProjectTaskSuggesterInputSchema
>;

const AiProjectTaskSuggesterOutputSchema = z.object({
  tasks: z
    .array(TaskSchema)
    .describe('A detailed list of tasks and sub-tasks for the project.'),
});
export type AiProjectTaskSuggesterOutput = z.infer<
  typeof AiProjectTaskSuggesterOutputSchema
>;

export async function suggestProjectTasks(
  input: AiProjectTaskSuggesterInput
): Promise<AiProjectTaskSuggesterOutput> {
  return aiProjectTaskSuggesterFlow(input);
}

const aiProjectTaskSuggesterPrompt = ai.definePrompt({
  name: 'aiProjectTaskSuggesterPrompt',
  input: {schema: AiProjectTaskSuggesterInputSchema},
  output: {schema: AiProjectTaskSuggesterOutputSchema},
  prompt: `You are an expert project manager assistant. Your goal is to break down a high-level project description into a detailed list of tasks and sub-tasks.

Based on the following project description, generate a comprehensive list of tasks. For each task, provide a detailed description and a list of sub-tasks, each with its own name and description. Ensure the tasks are logical, sequential where necessary, and cover all aspects of project execution.

Project Description: {{{projectDescription}}}

Think step-by-step and provide a structured output.`,
});

const aiProjectTaskSuggesterFlow = ai.defineFlow(
  {
    name: 'aiProjectTaskSuggesterFlow',
    inputSchema: AiProjectTaskSuggesterInputSchema,
    outputSchema: AiProjectTaskSuggesterOutputSchema,
  },
  async input => {
    const {output} = await aiProjectTaskSuggesterPrompt(input);
    return output!;
  }
);
