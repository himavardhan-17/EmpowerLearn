
'use server';

/**
 * @fileOverview An AI agent that suggests the next lesson for a student.
 *
 * - suggestNextLesson: A function that suggests the next lesson.
 * - SuggestNextLessonInput: The input type for the function.
 * - SuggestNextLessonOutput: The return type for the function.
 */

import { ai } from '@/ai/genkit';
import { z } from 'genkit';

const SuggestNextLessonInputSchema = z.object({
  studentId: z.string().describe("The ID of the student."),
  studentName: z.string().describe("The name of the student."),
  recentPerformance: z.string().describe("A summary of the student's recent quiz scores and observed behavior."),
  availableLessons: z.array(z.string()).describe("A list of available lesson titles the student has not yet completed."),
});
export type SuggestNextLessonInput = z.infer<typeof SuggestNextLessonInputSchema>;

const SuggestNextLessonOutputSchema = z.object({
  lessonTitle: z.string().describe("The title of the suggested lesson."),
  reason: z.string().describe("A short, encouraging reason for why this lesson is being suggested."),
});
export type SuggestNextLessonOutput = z.infer<typeof SuggestNextLessonOutputSchema>;


export async function suggestNextLesson(
  input: SuggestNextLessonInput
): Promise<SuggestNextLessonOutput> {
  return suggestNextLessonFlow(input);
}

const prompt = ai.definePrompt({
  name: 'suggestNextLessonPrompt',
  input: { schema: SuggestNextLessonInputSchema },
  output: { schema: SuggestNextLessonOutputSchema },
  prompt: `You are an encouraging and insightful AI academic advisor for a student named {{{studentName}}}.

Your goal is to recommend the single most impactful lesson for them to take next.

Here is the information you have:
- Student's Recent Performance: {{{recentPerformance}}}
- Available Lessons to choose from: {{#each availableLessons}}- {{{this}}}{{/each}}

Analyze the student's performance and select ONE lesson from the "Available Lessons" list that would be most beneficial. This could be a topic they seem to be struggling with, or a natural next step in their learning path.

Provide the title of the lesson and a brief, positive one-sentence explanation for your recommendation.
`,
});

const suggestNextLessonFlow = ai.defineFlow(
  {
    name: 'suggestNextLessonFlow',
    inputSchema: SuggestNextLessonInputSchema,
    outputSchema: SuggestNextLessonOutputSchema,
  },
  async (input) => {
    const { output } = await prompt(input);
    return output!;
  }
);
