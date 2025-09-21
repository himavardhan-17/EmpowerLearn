
'use server';
/**
 * @fileOverview An AI agent that generates audio narration for lesson content.
 *
 * - generateLessonAudio: A function that generates the audio.
 * - GenerateLessonAudioInput: The input type for the function.
 * - GenerateLessonAudioOutput: The return type for the function.
 */

import { ai } from '@/ai/genkit';
import { z } from 'genkit';
import { googleAI } from '@genkit-ai/googleai';
import wav from 'wav';

export const GenerateLessonAudioInputSchema = z.object({
  text: z.string().describe("The lesson text to be converted to speech."),
});
export type GenerateLessonAudioInput = z.infer<typeof GenerateLessonAudioInputSchema>;

export const GenerateLessonAudioOutputSchema = z.object({
  audioDataUri: z
    .string()
    .describe(
      "The generated audio, as a data URI in WAV format. Expected format: 'data:audio/wav;base64,<encoded_data>'."
    ),
});
export type GenerateLessonAudioOutput = z.infer<typeof GenerateLessonAudioOutputSchema>;

async function toWav(
    pcmData: Buffer,
    channels = 1,
    rate = 24000,
    sampleWidth = 2
  ): Promise<string> {
    return new Promise((resolve, reject) => {
      const writer = new wav.Writer({
        channels,
        sampleRate: rate,
        bitDepth: sampleWidth * 8,
      });
  
      let bufs: any[] = [];
      writer.on('error', reject);
      writer.on('data', function (d) {
        bufs.push(d);
      });
      writer.on('end', function () {
        resolve(Buffer.concat(bufs).toString('base64'));
      });
  
      writer.write(pcmData);
      writer.end();
    });
}

export async function generateLessonAudio(
  input: GenerateLessonAudioInput
): Promise<GenerateLessonAudioOutput> {
  const { media } = await ai.generate({
    model: googleAI.model('gemini-2.5-flash-preview-tts'),
    config: {
      responseModalities: ['AUDIO'],
      speechConfig: {
        voiceConfig: {
          prebuiltVoiceConfig: { voiceName: 'Algenib' }, // A calm, clear voice
        },
      },
    },
    prompt: input.text,
  });

  if (!media?.url) {
    throw new Error('Audio generation failed to return media.');
  }

  const audioBuffer = Buffer.from(
    media.url.substring(media.url.indexOf(',') + 1),
    'base64'
  );

  const wavBase64 = await toWav(audioBuffer);

  return {
    audioDataUri: 'data:audio/wav;base64,' + wavBase64,
  };
}
