
'use client';

import { useState } from 'react';
import type { Lesson } from '@/lib/data';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Separator } from '@/components/ui/separator';
import { Quiz } from '@/components/lessons/Quiz';
import { generateLessonAudio } from '@/ai/flows/lesson-audio-narration';
import { useToast } from '@/hooks/use-toast';
import { Volume2, Loader2, PlayCircle } from 'lucide-react';
import { Alert, AlertDescription, AlertTitle } from '../ui/alert';

interface LessonViewProps {
  lesson: Lesson;
}

type Language = 'en' | 'pb' | 'hi' | 'te';

function stripHtml(html: string){
   let doc = new DOMParser().parseFromString(html, 'text/html');
   return doc.body.textContent || "";
}

export function LessonView({ lesson }: LessonViewProps) {
  const [language, setLanguage] = useState<Language>('en');
  const [isGeneratingAudio, setIsGeneratingAudio] = useState(false);
  const [audioDataUri, setAudioDataUri] = useState<string | null>(null);
  const { toast } = useToast();

  const content = {
    en: lesson.content_en,
    pb: lesson.content_pb,
    hi: lesson.content_hi,
    te: lesson.content_te,
  }[language];

  const quizData = {
      title: lesson.title,
      questions: lesson.quiz.questions.map(q => ({
          question_en: q.question_en,
          question_pb: q.question_pb,
          question_hi: q.question_hi,
          question_te: q.question_te,
          options_en: q.options_en,
          options_pb: q.options_pb,
          options_hi: q.options_hi,
          options_te: q.options_te,
          correctAnswerIndex: q.correctAnswerIndex
      }))
  }

  const handleGenerateAudio = async () => {
    setIsGeneratingAudio(true);
    setAudioDataUri(null);
    try {
        const plainText = stripHtml(content);
        const result = await generateLessonAudio({ text: plainText });
        setAudioDataUri(result.audioDataUri);
    } catch(e) {
        console.error(e);
        toast({
            title: "Audio Generation Failed",
            description: "Sorry, we couldn't generate audio for this lesson at the moment.",
            variant: "destructive"
        })
    } finally {
        setIsGeneratingAudio(false);
    }
  }

  return (
    <div className="max-w-4xl mx-auto flex flex-col gap-8">
      <Card>
        <CardHeader>
          <div className="flex justify-between items-start flex-wrap gap-4">
            <div>
              <CardTitle className="font-headline text-3xl mb-2">
                {lesson.title}
              </CardTitle>
            </div>
            <div className="flex gap-2 flex-wrap justify-end">
              <Button
                variant={language === 'en' ? 'default' : 'outline'}
                onClick={() => setLanguage('en')}
              >
                English
              </Button>
              <Button
                variant={language === 'pb' ? 'default' : 'outline'}
                onClick={() => setLanguage('pb')}
              >
                ਪੰਜਾਬੀ
              </Button>
               <Button
                variant={language === 'hi' ? 'default' : 'outline'}
                onClick={() => setLanguage('hi')}
              >
                हिंदी
              </Button>
               <Button
                variant={language === 'te' ? 'default' : 'outline'}
                onClick={() => setLanguage('te')}
              >
                తెలుగు
              </Button>
            </div>
          </div>
        </CardHeader>
        <CardContent className="space-y-6">
            <div className="flex items-center gap-4">
                <Button onClick={handleGenerateAudio} disabled={isGeneratingAudio} variant="outline">
                    {isGeneratingAudio ? <Loader2 className="mr-2 h-4 w-4 animate-spin"/> : <Volume2 className="mr-2 h-4 w-4"/>}
                    Listen to Lesson
                </Button>
            </div>
            {isGeneratingAudio && (
                <Alert>
                    <PlayCircle className="h-4 w-4"/>
                    <AlertTitle>AI Narrator is warming up...</AlertTitle>
                    <AlertDescription>
                        Generating the audio for you. This might take a moment.
                    </AlertDescription>
                </Alert>
            )}
            {audioDataUri && (
                <audio controls src={audioDataUri} className="w-full">
                    Your browser does not support the audio element.
                </audio>
            )}

          <div
            className="prose dark:prose-invert max-w-none text-foreground"
            dangerouslySetInnerHTML={{ __html: content }}
          />

           {lesson.videoUrl && (
            <div>
                <h3 className="font-headline text-2xl mb-4 mt-8 pt-4 border-t">Lesson Video</h3>
                <div className="aspect-video w-full">
                    {lesson.videoUrl.startsWith('data:video') ? (
                        <video src={lesson.videoUrl} controls className="w-full rounded-md" />
                    ) : (
                        <iframe 
                            className="w-full h-full rounded-lg"
                            src={lesson.videoUrl.replace("watch?v=", "embed/")}
                            title="YouTube video player" 
                            frameBorder="0" 
                            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" 
                            allowFullScreen>
                        </iframe>
                    )}
                </div>
            </div>
            )}
        </CardContent>
      </Card>

      <Separator />

      <Card>
        <CardHeader>
          <CardTitle className="font-headline text-2xl">Check Your Knowledge</CardTitle>
        </CardHeader>
        <CardContent>
          <Quiz quiz={quizData} language={language} />
        </CardContent>
      </Card>
    </div>
  );
}
