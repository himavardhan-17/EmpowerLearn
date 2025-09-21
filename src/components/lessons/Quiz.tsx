'use client';

import { useState } from 'react';
import type { Lesson, Student } from '@/lib/data';
import { Button } from '@/components/ui/button';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { Label } from '@/components/ui/label';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { cn } from '@/lib/utils';
import { CheckCircle, XCircle, RotateCw, Sparkles, Loader2 } from 'lucide-react';
import { Progress } from '../ui/progress';
import { generateStudentQuizFeedback, GenerateStudentQuizFeedbackInput } from '@/ai/flows/student-quiz-feedback';
import { Skeleton } from '../ui/skeleton';
import { students } from '@/lib/data';

type Language = 'en' | 'pb' | 'hi' | 'te';

interface QuizProps {
  quiz: Lesson['quiz'];
  language: Language;
}

type AnswerState = 'unanswered' | 'correct' | 'incorrect';
type AnswerRecord = {
  question: string;
  studentAnswer: string;
  correctAnswer: string;
  isCorrect: boolean;
}

export function Quiz({ quiz, language }: QuizProps) {
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState<number | null>(null);
  const [score, setScore] = useState(0);
  const [answerState, setAnswerState] = useState<AnswerState>('unanswered');
  const [isFinished, setIsFinished] = useState(false);
  const [answers, setAnswers] = useState<AnswerRecord[]>([]);

  // AI Feedback state
  const [feedback, setFeedback] = useState<Awaited<ReturnType<typeof generateStudentQuizFeedback>> | null>(null);
  const [isGeneratingFeedback, setIsGeneratingFeedback] = useState(false);

  // Mock student for context
  const student: Student = students[0];

  const currentQuestion = quiz.questions[currentQuestionIndex];
  
  const getLocalized = (obj: any, prefix: string, lang: Language) => {
    return obj[`${prefix}_${lang}`];
  }

  const questionText = getLocalized(currentQuestion, 'question', language);
  const options = getLocalized(currentQuestion, 'options', language);

  const handleCheckAnswer = () => {
    if (selectedAnswer === null) return;
    
    const isCorrect = selectedAnswer === currentQuestion.correctAnswerIndex;
    if (isCorrect) {
      setScore(score + 1);
      setAnswerState('correct');
    } else {
      setAnswerState('incorrect');
    }

    setAnswers(prev => [...prev, {
      question: getLocalized(currentQuestion, 'question', 'en'), // always send english to AI
      studentAnswer: getLocalized(currentQuestion, 'options', 'en')[selectedAnswer],
      correctAnswer: getLocalized(currentQuestion, 'options', 'en')[currentQuestion.correctAnswerIndex],
      isCorrect,
    }]);
  };

  const handleNextQuestion = () => {
    if (currentQuestionIndex < quiz.questions.length - 1) {
      setCurrentQuestionIndex(currentQuestionIndex + 1);
      setSelectedAnswer(null);
      setAnswerState('unanswered');
    } else {
      setIsFinished(true);
      handleGenerateFeedback();
    }
  };
  
  const handleRestart = () => {
    setCurrentQuestionIndex(0);
    setSelectedAnswer(null);
    setScore(0);
    setAnswerState('unanswered');
    setIsFinished(false);
    setAnswers([]);
    setFeedback(null);
  };

  const handleGenerateFeedback = async () => {
    setIsGeneratingFeedback(true);
    setFeedback(null);
    try {
      const input: GenerateStudentQuizFeedbackInput = {
        studentId: student.id,
        quizTitle: quiz.title,
        questionsAndAnswers: answers,
        score: score,
        totalQuestions: quiz.questions.length,
      };
      const result = await generateStudentQuizFeedback(input);
      setFeedback(result);
    } catch (error) {
      console.error("Failed to generate feedback", error);
      // You could set an error state here to show in the UI
    } finally {
      setIsGeneratingFeedback(false);
    }
  };

  if (isFinished) {
    return (
        <Card className="text-center">
            <CardHeader>
                <CardTitle className="font-headline text-2xl">Quiz Complete!</CardTitle>
                <CardDescription>You've finished the quiz. Here's how you did.</CardDescription>
            </CardHeader>
            <CardContent>
                <p className="text-4xl font-bold font-headline">
                    {score} / {quiz.questions.length}
                </p>
                <p className="mt-2 text-lg">Your score: {((score / quiz.questions.length) * 100).toFixed(0)}%</p>
                 <Progress value={((score / quiz.questions.length) * 100)} className="w-[60%] mx-auto mt-4" />

                <div className="mt-6">
                  {isGeneratingFeedback && (
                    <div className="space-y-4">
                      <div className="flex justify-center items-center gap-2 text-primary">
                        <Loader2 className="animate-spin" />
                        <span className="font-semibold">Your AI coach is preparing feedback...</span>
                      </div>
                      <Skeleton className="h-8 w-1/4 mx-auto" />
                      <Skeleton className="h-20 w-full" />
                    </div>
                  )}
                  {feedback && (
                    <Card className="bg-primary/10 border-primary/20 text-left">
                       <CardHeader>
                          <CardTitle className="font-headline text-xl flex items-center gap-2">
                            <Sparkles className="text-primary"/>
                            AI Coach Feedback
                          </CardTitle>
                        </CardHeader>
                      <CardContent className="space-y-4">
                        <div>
                            <h4 className="font-semibold mb-2">Overall Feedback</h4>
                            <p>{feedback.overallFeedback}</p>
                        </div>
                        <div>
                            <h4 className="font-semibold mb-2">What You Did Well</h4>
                            <p>{feedback.strengths}</p>
                        </div>
                         <div>
                            <h4 className="font-semibold mb-2">Areas to Review</h4>
                            <p>{feedback.areasForImprovement}</p>
                        </div>
                        <div>
                            <h4 className="font-semibold mb-2">Let's Learn!</h4>
                            <div className="prose dark:prose-invert prose-sm max-w-none" dangerouslySetInnerHTML={{__html: feedback.remedialContent.replace(/\n/g, '<br />')}} />
                        </div>
                      </CardContent>
                    </Card>
                  )}
                </div>

            </CardContent>
            <CardFooter className='justify-center gap-4'>
                <Button onClick={handleRestart} variant="outline">
                    <RotateCw className="mr-2 h-4 w-4" />
                    Try Again
                </Button>
                {!feedback && !isGeneratingFeedback && (
                  <Button onClick={handleGenerateFeedback} disabled={isGeneratingFeedback}>
                    {isGeneratingFeedback ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : <Sparkles className="mr-2 h-4 w-4" />}
                    Get AI Feedback
                  </Button>
                )}
            </CardFooter>
        </Card>
    )
  }

  return (
    <div className="space-y-6">
        <div className="space-y-2">
         <Progress value={((currentQuestionIndex) / quiz.questions.length) * 100} className="w-full" />
        <p className="text-sm text-muted-foreground">Question {currentQuestionIndex + 1} of {quiz.questions.length}</p>
      </div>

      <h3 className="text-xl font-semibold">{questionText}</h3>
      <RadioGroup
        onValueChange={(value) => setSelectedAnswer(Number(value))}
        value={selectedAnswer !== null ? String(selectedAnswer) : undefined}
        disabled={answerState !== 'unanswered'}
      >
        {options.map((option: string, index: number) => {
          const isCorrect = index === currentQuestion.correctAnswerIndex;
          const isSelected = index === selectedAnswer;

          return (
            <div key={index}>
              <Label
                className={cn(
                  'flex items-center space-x-3 rounded-md border p-4 cursor-pointer transition-colors',
                  answerState !== 'unanswered' && isCorrect && 'border-green-500 bg-green-500/10',
                  answerState !== 'unanswered' && isSelected && !isCorrect && 'border-red-500 bg-red-500/10',
                  answerState === 'unanswered' && 'hover:bg-accent'
                )}
              >
                <RadioGroupItem value={String(index)} id={`q${currentQuestionIndex}-o${index}`} />
                <span>{option}</span>
                {answerState === 'correct' && isSelected && <CheckCircle className="ml-auto h-5 w-5 text-green-500" />}
                {answerState === 'incorrect' && isSelected && <XCircle className="ml-auto h-5 w-5 text-red-500" />}
              </Label>
            </div>
          );
        })}
      </RadioGroup>
      <div className="flex justify-end">
        {answerState === 'unanswered' ? (
          <Button onClick={handleCheckAnswer} disabled={selectedAnswer === null}>
            Check Answer
          </Button>
        ) : (
          <Button onClick={handleNextQuestion}>
            {currentQuestionIndex < quiz.questions.length - 1 ? 'Next Question' : 'Finish Quiz'}
          </Button>
        )}
      </div>
    </div>
  );
}
