'use server';

/**
 * @fileOverview Implements an adaptive quiz difficulty flow.
 *
 * Exports:
 * - `adjustQuizDifficulty`: Adjusts the difficulty of a quiz based on student performance.
 * - `AdjustQuizDifficultyInput`: Input type for the `adjustQuizDifficulty` function.
 * - `AdjustQuizDifficultyOutput`: Output type for the `adjustQuizDifficulty` function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const AdjustQuizDifficultyInputSchema = z.object({
  studentId: z.string().describe('The ID of the student taking the quiz.'),
  quizId: z.string().describe('The ID of the quiz being taken.'),
  questionId: z.string().describe('The ID of the question being answered.'),
  studentAnswer: z.string().describe('The student\u2019s answer to the question.'),
  isCorrect: z.boolean().describe('Whether the student answered the question correctly.'),
  currentDifficulty: z
    .enum(['easy', 'medium', 'hard'])
    .describe('The current difficulty level of the quiz.'),
});

export type AdjustQuizDifficultyInput = z.infer<typeof AdjustQuizDifficultyInputSchema>;

const AdjustQuizDifficultyOutputSchema = z.object({
  newDifficulty: z
    .enum(['easy', 'medium', 'hard'])
    .describe('The new difficulty level of the quiz.'),
  reason: z.string().describe('The reason for the difficulty adjustment.'),
});

export type AdjustQuizDifficultyOutput = z.infer<typeof AdjustQuizDifficultyOutputSchema>;

export async function adjustQuizDifficulty(
  input: AdjustQuizDifficultyInput
): Promise<AdjustQuizDifficultyOutput> {
  return adjustQuizDifficultyFlow(input);
}

const adjustQuizDifficultyPrompt = ai.definePrompt({
  name: 'adjustQuizDifficultyPrompt',
  input: {schema: AdjustQuizDifficultyInputSchema},
  output: {schema: AdjustQuizDifficultyOutputSchema},
  prompt: `You are an AI that adjusts the difficulty of a quiz based on a student's performance.

  Student ID: {{{studentId}}}
  Quiz ID: {{{quizId}}}
  Question ID: {{{questionId}}}
  Student Answer: {{{studentAnswer}}}
  Is Correct: {{{isCorrect}}}
  Current Difficulty: {{{currentDifficulty}}}

  Based on the student's performance, adjust the difficulty of the quiz.
  If the student is consistently answering correctly, increase the difficulty.
  If the student is consistently answering incorrectly, decrease the difficulty.

  Explain the reason for the adjustment in the 'reason' field.
  The difficulty must be one of 'easy', 'medium', or 'hard'.
  Consider currentDifficulty when determining the newDifficulty.

  {{#if isCorrect}}
  The student answered correctly.
  {{else}}
  The student answered incorrectly.
  {{/if}}

  The current difficulty is {{{currentDifficulty}}}.

  New Difficulty:`,
});

const adjustQuizDifficultyFlow = ai.defineFlow(
  {
    name: 'adjustQuizDifficultyFlow',
    inputSchema: AdjustQuizDifficultyInputSchema,
    outputSchema: AdjustQuizDifficultyOutputSchema,
  },
  async input => {
    const {output} = await adjustQuizDifficultyPrompt(input);
    return output!;
  }
);
