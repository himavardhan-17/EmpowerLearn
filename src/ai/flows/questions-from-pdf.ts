
'use server';
/**
 * @fileOverview An AI agent that generates exam questions from a PDF document.
 *
 * - generateQuestionsFromPdf: A function that generates the questions.
 * - GenerateQuestionsFromPdfInput: The input type for the function.
 * - GenerateQuestionsFromPdfOutput: The return type for the function.
 */

import { ai } from '@/ai/genkit';
import { z } from 'genkit';

export const GenerateQuestionsFromPdfInputSchema = z.object({
  document: z
    .string()
    .describe(
      "The content of the PDF document, as a data URI that must include a MIME type and use Base64 encoding. Expected format: 'data:application/pdf;base64,<encoded_data>'."
    ),
});
export type GenerateQuestionsFromPdfInput = z.infer<typeof GenerateQuestionsFromPdfInputSchema>;

const QuestionSchema = z.object({
    type: z.enum(['mcq', 'paragraph']),
    question: z.string(),
    options: z.array(z.string()).optional(),
    answer: z.string().optional(),
});

export const GenerateQuestionsFromPdfOutputSchema = z.object({
  questions: z.array(QuestionSchema).describe("An array of 4-5 generated exam questions based on the document content."),
});
export type GenerateQuestionsFromPdfOutput = z.infer<typeof GenerateQuestionsFromPdfOutputSchema>;

export async function generateQuestionsFromPdf(
  input: GenerateQuestionsFromPdfInput
): Promise<GenerateQuestionsFromPdfOutput> {
  return generateQuestionsFromPdfFlow(input);
}

const prompt = ai.definePrompt({
  name: 'generateQuestionsFromPdfPrompt',
  input: { schema: GenerateQuestionsFromPdfInputSchema },
  output: { schema: GenerateQuestionsFromPdfOutputSchema },
  prompt: `You are an expert exam creator for a school. Analyze the provided document and generate a list of 4-5 exam questions based on its content.

    - Include a mix of multiple-choice (mcq) and open-ended paragraph questions.
    - For multiple-choice questions, provide 4 options and specify the correct answer.
    - For paragraph questions, provide a model answer.
    - The questions should cover the key concepts from the document.

    Document:
    {{media url=document}}
    `,
});

const generateQuestionsFromPdfFlow = ai.defineFlow(
  {
    name: 'generateQuestionsFromPdfFlow',
    inputSchema: GenerateQuestionsFromPdfInputSchema,
    outputSchema: GenerateQuestionsFromPdfOutputSchema,
  },
  async (input) => {
    const { output } = await prompt(input);
    return output!;
  }
);
