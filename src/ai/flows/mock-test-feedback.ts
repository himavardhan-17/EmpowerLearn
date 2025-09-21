
'use server';

/**
 * @fileOverview An AI agent that provides feedback on a mock test.
 *
 * - generateMockTestFeedback - A function that generates feedback.
 * - GenerateMockTestFeedbackInput - The input type for the function.
 * - GenerateMockTestFeedbackOutput - The return type for the function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const QuestionFeedbackSchema = z.object({
  question: z.string().describe("The question the student answered."),
  studentAnswer: z.string().describe("The answer the student provided."),
  correctAnswer: z.string().describe("The correct answer."),
  isCorrect: z.boolean().describe("Whether the student's answer was correct."),
});

const GenerateMockTestFeedbackInputSchema = z.object({
  studentId: z.string().describe("The ID of the student."),
  questionsAndAnswers: z.array(QuestionFeedbackSchema).describe("An array of questions, student answers, and correct answers."),
  score: z.number().describe("The student's score out of the total number of questions."),
  totalQuestions: z.number().describe("The total number of questions in the mock test."),
});
export type GenerateMockTestFeedbackInput = z.infer<typeof GenerateMockTestFeedbackInputSchema>;

const GenerateMockTestFeedbackOutputSchema = z.object({
  overallFeedback: z.string().describe("An overall summary of the student's performance and encouragement for their final exam preparation."),
  strengths: z.string().describe("The topics or areas where the student performed well."),
  areasForImprovement: z.string().describe("Specific topics or concepts the student should focus on before the final exam."),
  studyTip: z.string().describe("A concrete, actionable study tip to help the student prepare more effectively."),
});
export type GenerateMockTestFeedbackOutput = z.infer<typeof GenerateMockTestFeedbackOutputSchema>;


export async function generateMockTestFeedback(
  input: GenerateMockTestFeedbackInput
): Promise<GenerateMockTestFeedbackOutput> {
  return mockTestFeedbackFlow(input);
}

const prompt = ai.definePrompt({
  name: 'mockTestFeedbackPrompt',
  input: {schema: GenerateMockTestFeedbackInputSchema},
  output: {schema: GenerateMockTestFeedbackOutputSchema},
  prompt: `You are an encouraging and helpful AI mentor preparing a student for their final exam. Your goal is to provide constructive feedback on their mock test performance.

You will be provided with the student's answers and the correct answers for a mock test.

Student Score: {{{score}}} out of {{{totalQuestions}}}

Here are the questions and the student's performance on each:
{{#each questionsAndAnswers}}
- Question: "{{question}}"
  - Student Answered: "{{studentAnswer}}" ({{#if isCorrect}}Correct{{else}}Incorrect{{/if}})
  - Correct Answer: "{{correctAnswer}}"
{{/each}}

Based on this, you need to generate personalized feedback to help them prepare for the real exam.

1.  **Overall Feedback:** Start with an encouraging summary. Emphasize that this is a practice test and a great learning opportunity.
2.  **Strengths:** Identify the topics or types of questions they answered correctly to build their confidence.
3.  **Areas for Improvement:** Gently point out the topics or concepts where they made mistakes. Frame this as what to focus on for their final prep.
4.  **Study Tip:** Provide one concrete, actionable study tip they can use. For example, "Try using flashcards for key terms" or "Review Chapter 3, focusing on the diagrams."

Your tone should always be positive, supportive, and focused on using this mock test as a tool for success on the final exam.
`,
});

const mockTestFeedbackFlow = ai.defineFlow(
  {
    name: 'mockTestFeedbackFlow',
    inputSchema: GenerateMockTestFeedbackInputSchema,
    outputSchema: GenerateMockTestFeedbackOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
