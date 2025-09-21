
'use server';
/**
 * @fileOverview An AI agent that generates a short story from an image.
 *
 * - generateStoryFromImage: A function that generates the story.
 * - GenerateStoryFromImageInput: The input type for the function.
 * - GenerateStoryFromImageOutput: The return type for the function.
 */

import { ai } from '@/ai/genkit';
import { z } from 'genkit';

export const GenerateStoryFromImageInputSchema = z.object({
  image: z
    .string()
    .describe(
      "A photo to generate a story from, as a data URI that must include a MIME type and use Base64 encoding. Expected format: 'data:<mimetype>;base64,<encoded_data>'."
    ),
});
export type GenerateStoryFromImageInput = z.infer<typeof GenerateStoryFromImageInputSchema>;

export const GenerateStoryFromImageOutputSchema = z.object({
  story: z.string().describe("A short, creative story inspired by the image. The story should be 3-4 paragraphs long."),
});
export type GenerateStoryFromImageOutput = z.infer<typeof GenerateStoryFromImageOutputSchema>;

export async function generateStoryFromImage(
  input: GenerateStoryFromImageInput
): Promise<GenerateStoryFromImageOutput> {
  return generateStoryFromImageFlow(input);
}

const prompt = ai.definePrompt({
  name: 'generateStoryFromImagePrompt',
  input: { schema: GenerateStoryFromImageInputSchema },
  output: { schema: GenerateStoryFromImageOutputSchema },
  prompt: `You are a creative and imaginative storyteller for children.
    Look at the image provided and write a short, magical story about it.
    The story should be about 3-4 paragraphs long and suitable for a young audience.
    Be whimsical and engaging.

    Image: {{media url=image}}`,
});

const generateStoryFromImageFlow = ai.defineFlow(
  {
    name: 'generateStoryFromImageFlow',
    inputSchema: GenerateStoryFromImageInputSchema,
    outputSchema: GenerateStoryFromImageOutputSchema,
  },
  async (input) => {
    const { output } = await prompt(input);
    return output!;
  }
);
