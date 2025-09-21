'use server';

/**
 * @fileOverview An AI agent that provides feedback to students on their quiz performance.
 *
 * - generateStudentQuizFeedback - A function that generates feedback.
 * - GenerateStudentQuizFeedbackInput - The input type for the function.
 * - GenerateStudentQuizFeedbackOutput - The return type for the function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const QuestionFeedbackSchema = z.object({
  question: z.string().describe("The question the student answered."),
  studentAnswer: z.string().describe("The answer the student provided."),
  correctAnswer: z.string().describe("The correct answer."),
  isCorrect: z.boolean().describe("Whether the student's answer was correct."),
});

const GenerateStudentQuizFeedbackInputSchema = z.object({
  studentId: z.string().describe("The ID of the student."),
  quizTitle: z.string().describe("The title of the quiz."),
  questionsAndAnswers: z.array(QuestionFeedbackSchema).describe("An array of questions, student answers, and correct answers."),
  score: z.number().describe("The student's score out of the total number of questions."),
  totalQuestions: z.number().describe("The total number of questions in the quiz."),
});
export type GenerateStudentQuizFeedbackInput = z.infer<typeof GenerateStudentQuizFeedbackInputSchema>;

const GenerateStudentQuizFeedbackOutputSchema = z.object({
  overallFeedback: z.string().describe("An overall summary of the student's performance and encouragement."),
  strengths: z.string().describe("The topics or areas where the student performed well."),
  areasForImprovement: z.string().describe("Specific topics or concepts the student should focus on."),
  remedialContent: z.string().describe("A mini-lesson or explanation of the key concepts the student struggled with. This should be presented in a clear, simple, and encouraging tone. Use markdown for formatting if needed."),
});
export type GenerateStudentQuizFeedbackOutput = z.infer<typeof GenerateStudentQuizFeedbackOutputSchema>;


export async function generateStudentQuizFeedback(
  input: GenerateStudentQuizFeedbackInput
): Promise<GenerateStudentQuizFeedbackOutput> {
  return studentQuizFeedbackFlow(input);
}

const prompt = ai.definePrompt({
  name: 'studentQuizFeedbackPrompt',
  input: {schema: GenerateStudentQuizFeedbackInputSchema},
  output: {schema: GenerateStudentQuizFeedbackOutputSchema},
  prompt: `You are an encouraging and helpful AI student mentor. Your goal is to provide constructive feedback on a student's quiz performance.

You will be provided with the student's answers and the correct answers for a quiz.

Quiz Title: {{{quizTitle}}}
Student Score: {{{score}}} out of {{{totalQuestions}}}

Here are the questions and the student's performance on each:
{{#each questionsAndAnswers}}
- Question: "{{question}}"
  - Student Answered: "{{studentAnswer}}" ({{#if isCorrect}}Correct{{else}}Incorrect{{/if}})
  - Correct Answer: "{{correctAnswer}}"
{{/each}}

Based on this, you need to generate personalized feedback.

1.  **Overall Feedback:** Start with an encouraging summary of their performance.
2.  **Strengths:** Identify the topics or types of questions they answered correctly and praise them for it.
3.  **Areas for Improvement:** Gently point out the topics or concepts where they made mistakes.
4.  **Remedial Content:** Provide a clear and simple mini-lesson explaining the concepts for the questions they got wrong. Be supportive and aim to build their confidence. Explain it like a friendly teacher would. Use Markdown for formatting if needed (e.g., headings, bold text, lists).

Your tone should always be positive, supportive, and focused on learning and growth.
`,
});

const studentQuizFeedbackFlow = ai.defineFlow(
  {
    name: 'studentQuizFeedbackFlow',
    inputSchema: GenerateStudentQuizFeedbackInputSchema,
    outputSchema: GenerateStudentQuizFeedbackOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);