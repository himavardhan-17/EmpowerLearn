
'use server';
/**
 * @fileOverview An AI agent that generates lesson content from an image.
 *
 * - generateLessonFromImage: A function that generates the lesson.
 * - GenerateLessonFromImageInput: The input type for the function.
 * - GenerateLessonFromImageOutput: The return type for the function.
 */

import { ai } from '@/ai/genkit';
import { z } from 'genkit';

export const GenerateLessonFromImageInputSchema = z.object({
  image: z
    .string()
    .describe(
      "A photo to generate lesson content from, as a data URI that must include a MIME type and use Base64 encoding. Expected format: 'data:<mimetype>;base64,<encoded_data>'."
    ),
});
export type GenerateLessonFromImageInput = z.infer<typeof GenerateLessonFromImageInputSchema>;

export const GenerateLessonFromImageOutputSchema = z.object({
  title: z.string().describe("A concise, descriptive title for the lesson based on the image content."),
  content: z.string().describe("A few paragraphs of educational content explaining the main subject of the image. Use HTML for formatting, like <p> and <h3> tags."),
});
export type GenerateLessonFromImageOutput = z.infer<typeof GenerateLessonFromImageOutputSchema>;

export async function generateLessonFromImage(
  input: GenerateLessonFromImageInput
): Promise<GenerateLessonFromImageOutput> {
  return generateLessonFromImageFlow(input);
}

const prompt = ai.definePrompt({
  name: 'generateLessonFromImagePrompt',
  input: { schema: GenerateLessonFromImageInputSchema },
  output: { schema: GenerateLessonFromImageOutputSchema },
  prompt: `You are an expert curriculum developer. Analyze the provided image and generate a short lesson plan based on its content.

    1.  **Analyze the image** to identify the primary subject.
    2.  **Generate a concise Title** for a lesson about this subject.
    3.  **Write the Lesson Content** as a few paragraphs. Explain what is happening in the image and provide educational context. The content should be formatted in simple HTML (using <p>, <h3>, and <strong> tags).

    Image: {{media url=image}}`,
});

const generateLessonFromImageFlow = ai.defineFlow(
  {
    name: 'generateLessonFromImageFlow',
    inputSchema: GenerateLessonFromImageInputSchema,
    outputSchema: GenerateLessonFromImageOutputSchema,
  },
  async (input) => {
    const { output } = await prompt(input);
    return output!;
  }
);
