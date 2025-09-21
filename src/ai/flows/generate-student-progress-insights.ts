
'use server';

/**
 * @fileOverview An AI agent that provides holistic progress insights for a student.
 *
 * - generateStudentProgressInsights: A function that generates the insights.
 * - GenerateStudentProgressInsightsInput: The input type for the function.
 * - GenerateStudentProgressInsightsOutput: The return type for the function.
 */

import { ai } from '@/ai/genkit';
import { z } from 'genkit';

const QuizResultSchema = z.object({
    lessonTitle: z.string(),
    score: z.number(),
    totalQuestions: z.number(),
});

const GenerateStudentProgressInsightsInputSchema = z.object({
  studentId: z.string().describe("The ID of the student."),
  studentName: z.string().describe("The name of the student."),
  quizResults: z.array(QuizResultSchema).describe("An array of the student's recent quiz results."),
});
export type GenerateStudentProgressInsightsInput = z.infer<typeof GenerateStudentProgressInsightsInputSchema>;

const GenerateStudentProgressInsightsOutputSchema = z.object({
  overallSummary: z.string().describe("A brief, encouraging summary of the student's overall performance."),
  strengths: z.string().describe("A bulleted or short paragraph list of topics where the student is performing well."),
  areasForImprovement: z.string().describe("A bulleted or short paragraph list of topics where the student could improve, with gentle suggestions."),
});
export type GenerateStudentProgressInsightsOutput = z.infer<typeof GenerateStudentProgressInsightsOutputSchema>;


export async function generateStudentProgressInsights(
  input: GenerateStudentProgressInsightsInput
): Promise<GenerateStudentProgressInsightsOutput> {
  return generateStudentProgressInsightsFlow(input);
}

const prompt = ai.definePrompt({
  name: 'generateStudentProgressInsightsPrompt',
  input: { schema: GenerateStudentProgressInsightsInputSchema },
  output: { schema: GenerateStudentProgressInsightsOutputSchema },
  prompt: `You are an AI Learning Coach, and you're providing personalized feedback to a student named {{{studentName}}}.

Analyze the following quiz results to identify patterns of strengths and weaknesses. Your tone should be encouraging and focus on growth.

Student's Quiz Results:
{{#each quizResults}}
- Lesson: "{{lessonTitle}}" - Score: {{score}}/{{totalQuestions}}
{{/each}}

Based on these results, please generate:
1.  **Overall Summary:** A short, positive summary of their learning journey so far.
2.  **Strengths:** Identify the subjects or concepts where they are excelling.
3.  **Areas for Improvement:** Gently point out which topics they might want to review and offer encouragement.

Frame your feedback to be motivating, not discouraging.
`,
});

const generateStudentProgressInsightsFlow = ai.defineFlow(
  {
    name: 'generateStudentProgressInsightsFlow',
    inputSchema: GenerateStudentProgressInsightsInputSchema,
    outputSchema: GenerateStudentProgressInsightsOutputSchema,
  },
  async (input) => {
    const { output } = await prompt(input);
    return output!;
  }
);
