
'use server';
/**
 * @fileOverview An AI agent that generates a full lesson from a topic.
 *
 * - generateLessonFromTopic: A function that generates the lesson.
 * - GenerateLessonFromTopicInput: The input type for the function.
 * - GenerateLessonFromTopicOutput: The return type for the function.
 */

import { ai } from '@/ai/genkit';
import { z } from 'genkit';

export const GenerateLessonFromTopicInputSchema = z.object({
  topic: z.string().describe("The topic for the lesson to be generated."),
});
export type GenerateLessonFromTopicInput = z.infer<typeof GenerateLessonFromTopicInputSchema>;

const QuizQuestionSchema = z.object({
    question_en: z.string(),
    options_en: z.array(z.string()),
    correctAnswerIndex: z.number(),
});

export const GenerateLessonFromTopicOutputSchema = z.object({
  title: z.string().describe("A suitable title for the lesson about the topic."),
  description: z.string().describe("A short, one-sentence description of the lesson."),
  content_en: z.string().describe("The full lesson content, formatted in simple HTML (using <p>, <h3>, <strong>, and <ul>/<li> tags). It should be several paragraphs long."),
  quizQuestion: QuizQuestionSchema.describe("A single, relevant multiple-choice quiz question with four options."),
});
export type GenerateLessonFromTopicOutput = z.infer<typeof GenerateLessonFromTopicOutputSchema>;

export async function generateLessonFromTopic(
  input: GenerateLessonFromTopicInput
): Promise<GenerateLessonFromTopicOutput> {
  return generateLessonFromTopicFlow(input);
}

const prompt = ai.definePrompt({
  name: 'generateLessonFromTopicPrompt',
  input: { schema: GenerateLessonFromTopicInputSchema },
  output: { schema: GenerateLessonFromTopicOutputSchema },
  prompt: `You are an expert curriculum developer for students in rural India. Your goal is to create a complete, simple, and engaging lesson based on a given topic.

Topic: {{{topic}}}

Please generate the following:
1.  **Title**: A clear and simple title for the lesson.
2.  **Description**: A single sentence summarizing the lesson.
3.  **Content**: Several paragraphs of lesson content. Use simple language and analogies. Format it using basic HTML tags like <p>, <h3>, <strong>, and <ul>/<li>.
4.  **Quiz Question**: A single, relevant multiple-choice question about the lesson content. Provide four options and indicate the correct answer index (0-3).
`,
});

const generateLessonFromTopicFlow = ai.defineFlow(
  {
    name: 'generateLessonFromTopicFlow',
    inputSchema: GenerateLessonFromTopicInputSchema,
    outputSchema: GenerateLessonFromTopicOutputSchema,
  },
  async (input) => {
    const { output } = await prompt(input);
    return output!;
  }
);
