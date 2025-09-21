'use client';

import { useState } from "react";
import { AppLayout } from "@/components/layout/AppLayout";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { lessons, students } from "@/lib/data";
import { Progress } from "@/components/ui/progress";
import { CheckCircle, XCircle, Clock, Sparkles, Loader2 } from 'lucide-react';
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { generateStudentProgressInsights, GenerateStudentProgressInsightsInput } from "@/ai/flows/generate-student-progress-insights";
import { useAuth } from "@/context/AuthContext";
import { Skeleton } from "@/components/ui/skeleton";
import { StudentProgressChart } from "@/components/student/StudentProgressChart";

// Mock quiz results for the student
const quizResults = [
    { lessonId: '1', score: 2, total: 2, lessonTitle: "Introduction to Computers" },
    { lessonId: '2', score: 0, total: 1, lessonTitle: "Internet Safety" },
    { lessonId: '3', score: 1, total: 1, lessonTitle: "MS Office Basics" },
];


export default function StudentProgressPage() {
  const { currentUser } = useAuth();
  const student = students.find(s => s.id === currentUser?.studentIds?.[0] || s.id === currentUser?.id) || students[1];

  const [insights, setInsights] = useState<Awaited<ReturnType<typeof generateStudentProgressInsights>> | null>(null);
  const [isLoading, setIsLoading] = useState(false);

  const handleGenerateInsights = async () => {
      setIsLoading(true);
      setInsights(null);
      try {
          const input: GenerateStudentProgressInsightsInput = {
              studentId: student.id,
              studentName: student.name,
              quizResults: quizResults.map(r => ({
                  lessonTitle: r.lessonTitle,
                  score: r.score,
                  totalQuestions: r.total,
              }))
          };
          const result = await generateStudentProgressInsights(input);
          setInsights(result);
      } catch (error) {
          console.error("Failed to generate progress insights:", error);
      } finally {
          setIsLoading(false);
      }
  }


  const getStatus = (score: number, total: number) => {
      const percentage = (score/total) * 100;
      if (percentage === 100) return { icon: CheckCircle, color: "text-green-500", label: "Passed" };
      if (percentage >= 50) return { icon: CheckCircle, color: "text-yellow-500", label: "Passed" };
      return { icon: XCircle, color: "text-red-500", label: "Failed" };
  }

  return (
    <AppLayout>
      <div className="flex flex-col gap-8">
         <Card>
          <CardHeader>
            <CardTitle className="font-headline text-2xl">My Progress</CardTitle>
            <CardDescription>
              Review your quiz scores and track your learning journey.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <StudentProgressChart data={quizResults} />
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
              <h3 className="font-headline text-xl text-primary flex items-center gap-2"><Sparkles /> Your Personal AI Coach</h3>
          </CardHeader>
          <CardContent className="p-4 rounded-lg bg-primary/10 border border-primary/20 flex flex-col items-center gap-3">
                <p className="text-center text-muted-foreground text-sm">Want a summary of your performance? Your AI coach can give you personalized feedback on your learning so far.</p>
                <Button onClick={handleGenerateInsights} disabled={isLoading}>
                    {isLoading ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : <Sparkles className="mr-2 h-4 w-4" />}
                    Generate My Learning Insights
                </Button>
            </CardContent>
          </Card>

            {isLoading && (
                <Card>
                    <CardHeader>
                        <Skeleton className="h-6 w-1/2" />
                    </CardHeader>
                    <CardContent className="space-y-2">
                        <Skeleton className="h-4 w-full" />
                        <Skeleton className="h-4 w-full" />
                        <Skeleton className="h-4 w-3/4" />
                    </CardContent>
                </Card>
            )}

            {insights && (
                <Card className="bg-primary/5">
                    <CardHeader>
                        <CardTitle className="font-headline text-xl flex items-center gap-2"><Sparkles className="text-primary" /> AI Learning Insights</CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-4 prose prose-sm dark:prose-invert max-w-none">
                        <div>
                            <h4>Overall Summary</h4>
                            <p>{insights.overallSummary}</p>
                        </div>
                        <div>
                            <h4>Strengths</h4>
                            <p>{insights.strengths}</p>
                        </div>
                        <div>
                            <h4>Areas for Improvement</h4>
                            <p>{insights.areasForImprovement}</p>
                        </div>
                    </CardContent>
                </Card>
            )}
        <Card>
            <CardHeader>
                <CardTitle>Detailed Quiz Results</CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
                {quizResults.map(result => {
                    const lesson = lessons.find(l => l.id === result.lessonId);
                    const status = getStatus(result.score, result.total);
                    return (
                        <Card key={result.lessonId}>
                            <CardHeader className="flex flex-row items-center justify-between">
                                <div>
                                    <CardTitle className="text-lg">{lesson?.title}</CardTitle>
                                    <CardDescription>Quiz Performance</CardDescription>
                                </div>
                                <Badge variant={status.label === 'Passed' ? 'default': 'destructive'} className={status.label === 'Passed' ? `bg-green-600` : ''}>
                                    {status.label}
                                </Badge>
                            </CardHeader>
                            <CardContent className="flex items-center gap-4">
                            <status.icon className={`h-8 w-8 ${status.color}`} />
                            <div className="flex-1">
                                    <p className="font-bold text-xl">{result.score} / {result.total}</p>
                                    <p className="text-sm text-muted-foreground">Score</p>
                            </div>
                            <div className="w-1/2">
                                <Progress value={(result.score / result.total) * 100} />
                            </div>
                            </CardContent>
                        </Card>
                    )
                })}

                {lessons.filter(l => !quizResults.find(qr => qr.lessonId === l.id)).map(lesson => (
                    <Card key={lesson.id} className="opacity-60">
                        <CardHeader>
                            <CardTitle className="text-lg">{lesson.title}</CardTitle>
                            <CardDescription>Quiz Performance</CardDescription>
                        </CardHeader>
                        <CardContent className="flex items-center gap-4">
                            <Clock className="h-8 w-8 text-muted-foreground" />
                            <p className="text-muted-foreground">Not yet taken</p>
                        </CardContent>
                    </Card>
                ))}
            </CardContent>
        </Card>
      </div>
    </AppLayout>
  );
}
