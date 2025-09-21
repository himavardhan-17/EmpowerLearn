
'use server';
/**
 * @fileOverview An AI agent that generates a video from a text prompt.
 *
 * - generateVideoFromText: A function that generates the video.
 * - GenerateVideoFromTextInput: The input type for the function.
 * - GenerateVideoFromTextOutput: The return type for the function.
 */

import { ai } from '@/ai/genkit';
import { z } from 'genkit';
import { googleAI } from '@genkit-ai/googleai';
import { MediaPart } from 'genkit';

export const GenerateVideoFromTextInputSchema = z.object({
  prompt: z.string().describe("A short text prompt describing the video to generate."),
});
export type GenerateVideoFromTextInput = z.infer<typeof GenerateVideoFromTextInputSchema>;

export const GenerateVideoFromTextOutputSchema = z.object({
  videoDataUri: z
    .string()
    .describe(
      "The generated video, as a data URI that must include a MIME type and use Base64 encoding."
    ),
});
export type GenerateVideoFromTextOutput = z.infer<typeof GenerateVideoFromTextOutputSchema>;

async function downloadVideoAsBase64(video: MediaPart): Promise<string> {
    const fetch = (await import('node-fetch')).default;
    const apiKey = process.env.GEMINI_API_KEY;
    if (!apiKey) {
      throw new Error('GEMINI_API_KEY is not set.');
    }
    const videoDownloadResponse = await fetch(
      `${video.media!.url}&key=${apiKey}`
    );
  
    if (!videoDownloadResponse.ok) {
      throw new Error(`Failed to fetch video: ${videoDownloadResponse.statusText}`);
    }
  
    const buffer = await videoDownloadResponse.arrayBuffer();
    const base64 = Buffer.from(buffer).toString('base64');
    return `data:video/mp4;base64,${base64}`;
}


export async function generateVideoFromText(
  input: GenerateVideoFromTextInput
): Promise<GenerateVideoFromTextOutput> {
  let { operation } = await ai.generate({
    model: googleAI.model('veo-2.0-generate-001'),
    prompt: input.prompt,
    config: {
      durationSeconds: 5,
      aspectRatio: '16:9',
    },
  });

  if (!operation) {
    throw new Error('Expected the model to return an operation');
  }

  // Wait until the operation completes.
  while (!operation.done) {
    await new Promise((resolve) => setTimeout(resolve, 5000)); // Poll every 5 seconds
    operation = await ai.checkOperation(operation);
  }

  if (operation.error) {
    throw new Error('Failed to generate video: ' + operation.error.message);
  }

  const video = operation.output?.message?.content.find((p) => !!p.media);
  if (!video) {
    throw new Error('Failed to find the generated video');
  }

  const videoDataUri = await downloadVideoAsBase64(video);

  return { videoDataUri };
}
