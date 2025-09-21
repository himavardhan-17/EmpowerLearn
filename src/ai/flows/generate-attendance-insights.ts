
'use server';

/**
 * @fileOverview An AI agent that provides motivational insights on student attendance.
 *
 * - generateAttendanceInsights: A function that generates the insights.
 * - GenerateAttendanceInsightsInput: The input type for the function.
 * - GenerateAttendanceInsightsOutput: The return type for the function.
 */

import { ai } from '@/ai/genkit';
import { z } from 'genkit';

const GenerateAttendanceInsightsInputSchema = z.object({
  studentName: z.string().describe("The name of the student."),
  presentDays: z.number().describe("The number of days the student was present."),
  absentDays: z.number().describe("The number of days the student was absent."),
  attendancePercentage: z.number().describe("The student's overall attendance percentage."),
});
export type GenerateAttendanceInsightsInput = z.infer<typeof GenerateAttendanceInsightsInputSchema>;

const GenerateAttendanceInsightsOutputSchema = z.object({
  insight: z.string().describe("A short, motivational, and personalized insight based on the student's attendance record."),
});
export type GenerateAttendanceInsightsOutput = z.infer<typeof GenerateAttendanceInsightsOutputSchema>;


export async function generateAttendanceInsights(
  input: GenerateAttendanceInsightsInput
): Promise<GenerateAttendanceInsightsOutput> {
  return generateAttendanceInsightsFlow(input);
}

const prompt = ai.definePrompt({
  name: 'generateAttendanceInsightsPrompt',
  input: { schema: GenerateAttendanceInsightsInputSchema },
  output: { schema: GenerateAttendanceInsightsOutputSchema },
  prompt: `You are an encouraging AI school counselor speaking to a student named {{{studentName}}}.

You are providing a single, motivational sentence based on their attendance.

Here is their attendance data:
- Present Days: {{{presentDays}}}
- Absent Days: {{{absentDays}}}
- Attendance Percentage: {{{attendancePercentage}}}%

Based on the data, generate one encouraging sentence.
- If attendance is high (>= 90%), praise their consistency and explain its benefit (e.g., "Great job being so consistent, {{{studentName}}}! Coming to class regularly is the biggest step towards success.").
- If attendance is average (70-89%), acknowledge their effort and encourage them to keep it up (e.g., "You're building a good routine, {{{studentName}}}. Keep up the great effort, every day you attend makes a big difference!").
- If attendance is low (< 70%), be gentle and focus on the positive impact of improving (e.g., "Every day is a new chance to learn and grow, {{{studentName}}}. We're excited to see you in class!").

Do not sound robotic. Be warm and personal.
`,
});

const generateAttendanceInsightsFlow = ai.defineFlow(
  {
    name: 'generateAttendanceInsightsFlow',
    inputSchema: GenerateAttendanceInsightsInputSchema,
    outputSchema: GenerateAttendanceInsightsOutputSchema,
  },
  async (input) => {
    const { output } = await prompt(input);
    return output!;
  }
);
