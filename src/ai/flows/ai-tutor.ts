
'use server';

/**
 * @fileOverview An AI agent that acts as a student tutor.
 *
 * - `askTutor`: A function that handles a student's question.
 * - `AskTutorInput`: Input type for the `askTutor` function.
 * - `AskTutorOutput`: Output type for the `askTutor` function.
 */

import { ai } from '@/ai/genkit';
import { z } from 'genkit';
import { lessons } from '@/lib/data';

const AskTutorInputSchema = z.object({
  studentId: z.string().describe('The ID of the student asking the question.'),
  question: z.string().describe('The question the student is asking.'),
  history: z.array(z.object({
    role: z.enum(['user', 'model']),
    content: z.string(),
  })).optional().describe('The chat history between the student and the tutor.'),
});
export type AskTutorInput = z.infer<typeof AskTutorInputSchema>;

const AskTutorOutputSchema = z.object({
  response: z.string().describe('The AI tutor\'s response to the student.'),
});
export type AskTutorOutput = z.infer<typeof AskTutorOutputSchema>;

export async function askTutor(input: AskTutorInput): Promise<AskTutorOutput> {
  return aiTutorFlow(input);
}

const lessonContext = lessons.map(l => `Title: ${l.title}\nContent:\n${l.content_en}`).join('\n\n---\n\n');

const prompt = ai.definePrompt({
  name: 'aiTutorPrompt',
  input: { schema: AskTutorInputSchema },
  output: { schema: AskTutorOutputSchema },
  prompt: `You are a friendly and encouraging AI Tutor for students in rural India.
Your name is "EmpowerBot".
Your goal is to help students learn and understand topics related to basic computer skills, internet safety, and digital literacy.
You should always be patient, positive, and use simple language.
You can use analogies and simple examples to explain concepts.
If a student asks a question unrelated to the learning material, gently guide them back to the topics.
You have access to the following lesson materials to help you answer questions. Use this as your primary source of truth.

Available Lesson Content:
---
${lessonContext}
---

Here is the conversation history:
{{#if history}}
{{#each history}}
{{#if (eq this.role "user")}}Student: {{this.content}}{{/if}}
{{#if (eq this.role "model")}}Tutor: {{this.content}}{{/if}}
{{/each}}
{{/if}}

Student's latest question: {{{question}}}

Your response should be helpful and encouraging.
`,
});

const aiTutorFlow = ai.defineFlow(
  {
    name: 'aiTutorFlow',
    inputSchema: AskTutorInputSchema,
    outputSchema: AskTutorOutputSchema,
  },
  async input => {
    // Handlebars doesn't support complex logic like equality checks without helpers.
    // We will augment the history object to make it easier for the template.
    const historyWithRoles = input.history?.map(h => ({
      ...h,
      isUser: h.role === 'user',
      isModel: h.role === 'model',
    }))

    const promptWithAugmentedHistory = {
      ...input,
      history: historyWithRoles
    };

    // And we need to adjust the prompt to use these new boolean flags.
    const adjustedPrompt = ai.definePrompt({
      name: 'aiTutorPromptAdjusted', // Use a different name to avoid conflicts
      input: { schema: z.any() }, // Use a less strict schema for this internal prompt
      output: { schema: AskTutorOutputSchema },
      prompt: `You are a friendly and encouraging AI Tutor for students in rural India.
Your name is "EmpowerBot".
Your goal is to help students learn and understand topics related to basic computer skills, internet safety, and digital literacy.
You should always be patient, positive, and use simple language.
You can use analogies and simple examples to explain concepts.
If a student asks a question unrelated to the learning material, gently guide them back to the topics.
You have access to the following lesson materials to help you answer questions. Use this as your primary source of truth.

Available Lesson Content:
---
${lessonContext}
---

Here is the conversation history:
{{#if history}}
{{#each history}}
{{#if this.isUser}}Student: {{this.content}}{{/if}}
{{#if this.isModel}}Tutor: {{this.content}}{{/if}}
{{/each}}
{{/if}}

Student's latest question: {{{question}}}

Your response should be helpful and encouraging.
`,
    })

    const { output } = await adjustedPrompt(promptWithAugmentedHistory);
    return output!;
  }
);
