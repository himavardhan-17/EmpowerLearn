'use server';
/**
 * @fileOverview An AI agent that generates insights for teachers based on student performance data.
 *
 * - generateInsightsForTeachers - A function that generates insights for teachers.
 * - GenerateInsightsForTeachersInput - The input type for the generateInsightsForTeachers function.
 * - GenerateInsightsForTeachersOutput - The return type for the generateInsightsForTeachers function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const GenerateInsightsForTeachersInputSchema = z.object({
  studentPerformanceData: z
    .string()
    .describe(
      'Student performance data, including student IDs, scores on quizzes, topics studied, and time spent on each topic.'
    ),
});
export type GenerateInsightsForTeachersInput = z.infer<
  typeof GenerateInsightsForTeachersInputSchema
>;

const GenerateInsightsForTeachersOutputSchema = z.object({
  insights: z.string().describe('AI-generated insights for teachers.'),
});
export type GenerateInsightsForTeachersOutput = z.infer<
  typeof GenerateInsightsForTeachersOutputSchema
>;

export async function generateInsightsForTeachers(
  input: GenerateInsightsForTeachersInput
): Promise<GenerateInsightsForTeachersOutput> {
  return generateInsightsForTeachersFlow(input);
}

const prompt = ai.definePrompt({
  name: 'generateInsightsForTeachersPrompt',
  input: {schema: GenerateInsightsForTeachersInputSchema},
  output: {schema: GenerateInsightsForTeachersOutputSchema},
  prompt: `You are an AI assistant helping teachers understand their students' performance.

  Given the following student performance data, generate insights for the teacher, such as common areas of struggle or students who need extra help.

  Student Performance Data:
  {{studentPerformanceData}}

  Insights:`,
});

const generateInsightsForTeachersFlow = ai.defineFlow(
  {
    name: 'generateInsightsForTeachersFlow',
    inputSchema: GenerateInsightsForTeachersInputSchema,
    outputSchema: GenerateInsightsForTeachersOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
