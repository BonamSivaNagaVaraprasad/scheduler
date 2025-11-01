'use server';

/**
 * @fileOverview An AI-powered smart scheduling assistant flow.
 *
 * - getSmartScheduleSuggestions - A function that provides smart schedule suggestions for tasks.
 * - SmartScheduleSuggestionsInput - The input type for the getSmartScheduleSuggestions function.
 * - SmartScheduleSuggestionsOutput - The return type for the getSmartScheduleSuggestions function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const SmartScheduleSuggestionsInputSchema = z.object({
  tasks: z.array(
    z.object({
      description: z.string().describe('Description of the task.'),
      deadline: z.string().describe('The deadline for the task (e.g., YYYY-MM-DD).'),
      priority: z.enum(['high', 'medium', 'low']).describe('Priority level of the task.'),
      duration: z.number().describe('Estimated duration of the task in hours.'),
    })
  ).describe('A list of tasks to schedule.'),
  currentSchedule: z.string().optional().describe('The user\'s current schedule.'),
});

export type SmartScheduleSuggestionsInput = z.infer<typeof SmartScheduleSuggestionsInputSchema>;

const SmartScheduleSuggestionsOutputSchema = z.object({
  suggestions: z.array(
    z.object({
      taskDescription: z.string().describe('Description of the task.'),
      suggestedTime: z.string().describe('Suggested time to schedule the task (e.g., YYYY-MM-DD HH:mm).'),
      reasoning: z.string().describe('Reasoning behind the suggested time.'),
    })
  ).describe('A list of suggested times for each task.'),
});

export type SmartScheduleSuggestionsOutput = z.infer<typeof SmartScheduleSuggestionsOutputSchema>;

export async function getSmartScheduleSuggestions(input: SmartScheduleSuggestionsInput): Promise<SmartScheduleSuggestionsOutput> {
  return smartScheduleSuggestionsFlow(input);
}

const prompt = ai.definePrompt({
  name: 'smartScheduleSuggestionsPrompt',
  input: {schema: SmartScheduleSuggestionsInputSchema},
  output: {schema: SmartScheduleSuggestionsOutputSchema},
  prompt: `You are a smart scheduling assistant that helps users find optimal times for their tasks.

  Consider the following tasks with their descriptions, deadlines, priorities, and durations:
  {{#each tasks}}
  - Description: {{this.description}}, Deadline: {{this.deadline}}, Priority: {{this.priority}}, Duration: {{this.duration}} hours
  {{/each}}

  {{#if currentSchedule}}
  Also, consider the user\'s current schedule: {{currentSchedule}}
  {{/if}}

  Suggest optimal times for each task, considering deadlines and priorities, to minimize conflicts. Provide a brief reasoning for each suggestion.

  Format your response as a JSON array of objects, where each object has the following properties:
  - taskDescription: The description of the task.
  - suggestedTime: The suggested time to schedule the task (e.g., YYYY-MM-DD HH:mm).
  - reasoning: The reasoning behind the suggested time.
`,
});

const smartScheduleSuggestionsFlow = ai.defineFlow(
  {
    name: 'smartScheduleSuggestionsFlow',
    inputSchema: SmartScheduleSuggestionsInputSchema,
    outputSchema: SmartScheduleSuggestionsOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
