'use server';

/**
 * @fileOverview A lesson summarization AI agent.
 *
 * - summarizeLessonContent - A function that handles the lesson summarization process.
 * - SummarizeLessonContentInput - The input type for the summarizeLessonContent function.
 * - SummarizeLessonContentOutput - The return type for the summarizeLessonContent function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const SummarizeLessonContentInputSchema = z.object({
  lessonContent: z
    .string()
    .describe('The lesson content to be summarized.'),
});
export type SummarizeLessonContentInput = z.infer<
  typeof SummarizeLessonContentInputSchema
>;

const SummarizeLessonContentOutputSchema = z.object({
  summary: z.string().describe('The summarized lesson content.'),
});
export type SummarizeLessonContentOutput = z.infer<
  typeof SummarizeLessonContentOutputSchema
>;

export async function summarizeLessonContent(
  input: SummarizeLessonContentInput
): Promise<SummarizeLessonContentOutput> {
  return summarizeLessonContentFlow(input);
}

const prompt = ai.definePrompt({
  name: 'summarizeLessonContentPrompt',
  input: {schema: SummarizeLessonContentInputSchema},
  output: {schema: SummarizeLessonContentOutputSchema},
  prompt: `You are an expert teacher specializing in simplifying complex topics for students.

  You will use this information to generate a summary of the lesson content.

  Lesson Content: {{{lessonContent}}}`,
});

const summarizeLessonContentFlow = ai.defineFlow(
  {
    name: 'summarizeLessonContentFlow',
    inputSchema: SummarizeLessonContentInputSchema,
    outputSchema: SummarizeLessonContentOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
