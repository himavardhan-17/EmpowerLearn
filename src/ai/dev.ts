
import { config } from 'dotenv';
config();

import '@/ai/flows/summarize-lesson-content.ts';
import '@/ai/flows/adaptive-quiz-difficulty.ts';
import '@/ai/flows/generate-insights-for-teachers.ts';
import '@/ai/flows/student-quiz-feedback.ts';
import '@/ai/flows/ai-tutor.ts';
import '@/ai/flows/suggest-next-lesson.ts';
import '@/ai/flows/generate-student-progress-insights.ts';
import '@/ai/flows/generate-attendance-insights.ts';
import '@/ai/flows/mock-test-feedback.ts';
import '@/ai/flows/generate-lesson-from-topic.ts';
import '@/ai/flows/lesson-audio-narration.ts';
import '@/ai/flows/generate-lesson-from-image.ts';
import '@/ai/flows/generate-student-avatar.ts';
import '@/ai/flows/generate-video-from-text.ts';
import '@/ai/flows/generate-story-from-image.ts';
import '@/ai/flows/questions-from-pdf.ts';

