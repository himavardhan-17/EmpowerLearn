
'use server';
/**
 * @fileOverview An AI agent that generates a student avatar.
 *
 * - generateStudentAvatar: A function that generates an avatar.
 * - GenerateStudentAvatarInput: The input type for the function.
 * - GenerateStudentAvatarOutput: The return type for the function.
 */

import { ai } from '@/ai/genkit';
import { z } from 'genkit';
import { googleAI } from '@genkit-ai/googleai';

export const GenerateStudentAvatarInputSchema = z.object({
  name: z.string().describe("The name of the student."),
});
export type GenerateStudentAvatarInput = z.infer<typeof GenerateStudentAvatarInputSchema>;

export const GenerateStudentAvatarOutputSchema = z.object({
  avatarDataUri: z
    .string()
    .describe(
      "The generated avatar image, as a data URI that must include a MIME type and use Base64 encoding."
    ),
});
export type GenerateStudentAvatarOutput = z.infer<typeof GenerateStudentAvatarOutputSchema>;

export async function generateStudentAvatar(
  input: GenerateStudentAvatarInput
): Promise<GenerateStudentAvatarOutput> {
  return generateStudentAvatarFlow(input);
}


const generateStudentAvatarFlow = ai.defineFlow(
  {
    name: 'generateStudentAvatarFlow',
    inputSchema: GenerateStudentAvatarInputSchema,
    outputSchema: GenerateStudentAvatarOutputSchema,
  },
  async (input) => {
    const { media } = await ai.generate({
        model: googleAI.model('imagen-4.0-fast-generate-001'),
        prompt: `Generate a cute, simple, and friendly cartoon-style avatar for a student named ${input.name}. The avatar should be a single character, like a friendly monster or a cute animal, on a plain, light-colored background. No text. Flat illustration style.`,
    });
    
    if (!media.url) {
        throw new Error('Image generation failed.');
    }

    return { avatarDataUri: media.url };
  }
);
