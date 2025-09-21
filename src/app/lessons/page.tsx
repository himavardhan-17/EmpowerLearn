
'use client';
import { AppLayout } from '@/components/layout/AppLayout';
import { LessonCard } from '@/components/lessons/LessonCard';
import { Button } from '@/components/ui/button';
import { useAuth } from '@/context/AuthContext';
import { lessons } from '@/lib/data';
import { PlusCircle, Sparkles } from 'lucide-react';
import Link from 'next/link';
import { summarizeLessonContent } from '@/ai/flows/summarize-lesson-content';
import { useState } from 'react';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from '@/components/ui/dialog';
import { Skeleton } from '@/components/ui/skeleton';

export default function LessonsPage() {
  const { currentUser } = useAuth();
  const isTeacher = currentUser?.role === 'teacher' || currentUser?.role === 'admin';

  const [isSummaryLoading, setIsSummaryLoading] = useState(false);
  const [summary, setSummary] = useState('');
  const [selectedLesson, setSelectedLesson] = useState<string | null>(null);

  const handleGetSummary = async (lesson: (typeof lessons)[0]) => {
    setSelectedLesson(lesson.title);
    setIsSummaryLoading(true);
    setSummary('');
    try {
      const result = await summarizeLessonContent({ lessonContent: lesson.content_en });
      setSummary(result.summary);
    } catch (e) {
      console.error(e);
      setSummary('Sorry, I was unable to generate a summary for this lesson.');
    } finally {
      setIsSummaryLoading(false);
    }
  };

  return (
    <AppLayout>
      {isTeacher ? (
        <div className="flex justify-end mb-6">
          <Link href="/lessons/new" passHref>
            <Button>
              <PlusCircle className="mr-2 h-4 w-4" />
              Create New Lesson
            </Button>
          </Link>
        </div>
      ) : (
         <div className="mb-6 bg-primary/10 border border-primary/20 p-4 rounded-lg text-center">
            <h1 className="font-headline text-2xl text-primary flex items-center justify-center gap-2"><Sparkles /> AI-Powered Learning</h1>
            <p className="text-muted-foreground mt-1">Click the ✨ button on any lesson to get a quick summary from your AI assistant!</p>
        </div>
      )}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        {lessons.map((lesson) => (
          <LessonCard key={lesson.id} lesson={lesson} onSummaryClick={() => handleGetSummary(lesson)} />
        ))}
      </div>
      <Dialog open={!!selectedLesson} onOpenChange={(isOpen) => !isOpen && setSelectedLesson(null)}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle className="flex items-center gap-2"><Sparkles className="text-primary" /> AI Summary: {selectedLesson}</DialogTitle>
            <DialogDescription>
              Here is a quick overview of the lesson.
            </DialogDescription>
          </DialogHeader>
          <div className="py-4">
            {isSummaryLoading ? (
                 <div className="space-y-2">
                    <Skeleton className="h-4 w-full" />
                    <Skeleton className="h-4 w-full" />
                    <Skeleton className="h-4 w-3/4" />
                </div>
            ) : (
                <p className="whitespace-pre-wrap">{summary}</p>
            )}
          </div>
        </DialogContent>
      </Dialog>
    </AppLayout>
  );
}
