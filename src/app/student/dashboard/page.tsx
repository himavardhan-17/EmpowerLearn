
'use client';
import { AppLayout } from "@/components/layout/AppLayout";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Button } from "@/components/ui/button";
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Flame, Star, Zap, BookOpen, Sparkles, Loader2, ArrowRight } from "lucide-react";
import { lessons, students } from '@/lib/data';
import { Progress } from "@/components/ui/progress";
import { suggestNextLesson } from "@/ai/flows/suggest-next-lesson";
import { useState, useEffect } from "react";
import Link from "next/link";
import { useAuth } from "@/context/AuthContext";
import { Skeleton } from "@/components/ui/skeleton";


export default function StudentDashboardPage() {
    const { currentUser } = useAuth();
    // In a real app, this would come from the auth context
    const student = students.find(s => s.id === currentUser?.studentIds?.[0] || s.id === currentUser?.id) || students[1]; 
    const completedLessons = 3;
    const totalLessons = lessons.length;
    const learningPoints = 450;
    const streak = 5;

    const [suggestion, setSuggestion] = useState<Awaited<ReturnType<typeof suggestNextLesson>> | null>(null);
    const [isLoading, setIsLoading] = useState(true);

    useEffect(() => {
        const getSuggestion = async () => {
            setIsLoading(true);
            try {
                // Mocking recent performance for the AI. In a real app, this would be dynamic.
                const recentPerformance = `Student ${student.name} recently scored 60% on 'MS Office Basics' and 100% on 'Internet Safety'. They seem to struggle with practical application but understand theoretical concepts well.`;
                const result = await suggestNextLesson({ studentId: student.id, studentName: student.name, recentPerformance, availableLessons: lessons.map(l => l.title) });
                setSuggestion(result);
            } catch (error) {
                console.error("Failed to get lesson suggestion:", error);
            } finally {
                setIsLoading(false);
            }
        };

        getSuggestion();
    }, [student.id, student.name]);

    const suggestedLesson = lessons.find(l => l.title === suggestion?.lessonTitle);

  return (
    <AppLayout>
      <div className="flex flex-col gap-8">
        <div>
            <h1 className="font-headline text-3xl font-bold">Welcome back, {student.name.split(' ')[0]}!</h1>
            <p className="text-muted-foreground">Ready for another day of learning?</p>
        </div>

        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Learning Streak</CardTitle>
              <Flame className="h-4 w-4 text-orange-500" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold font-headline">{streak} Days</div>
              <p className="text-xs text-muted-foreground">Keep it going!</p>
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Points Earned</CardTitle>
              <Star className="h-4 w-4 text-yellow-500" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold font-headline">{learningPoints}</div>
              <p className="text-xs text-muted-foreground">+30 from last quiz</p>
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Lessons Completed</CardTitle>
              <BookOpen className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold font-headline">{completedLessons} / {totalLessons}</div>
                <Progress value={(completedLessons/totalLessons)*100} className="h-2 mt-1" />
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Overall Progress</CardTitle>
              <Zap className="h-4 w-4 text-green-500" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold font-headline">{student.progress}%</div>
               <p className="text-xs text-muted-foreground">Across all subjects</p>
            </CardContent>
          </Card>
        </div>

        <div className="grid grid-cols-1 gap-8 lg:grid-cols-2">
            <Card className="bg-gradient-to-br from-primary/20 to-primary/5">
                <CardHeader>
                    <CardTitle className="font-headline flex items-center gap-2">
                        <Sparkles className="text-primary"/>
                        Your AI-Powered Next Step
                    </CardTitle>
                    <CardDescription>Based on your progress, we think this is the best lesson for you right now.</CardDescription>
                </CardHeader>
                <CardContent>
                   {isLoading && (
                     <div className="space-y-4">
                        <div className="flex items-center gap-4">
                            <Skeleton className="h-16 w-16 rounded-lg" />
                            <div className="flex-1 space-y-2">
                                <Skeleton className="h-4 w-3/4" />
                                <Skeleton className="h-4 w-1/2" />
                            </div>
                        </div>
                         <Skeleton className="h-8 w-full" />
                     </div>
                   )}
                   {suggestion && suggestedLesson && (
                    <div className="flex flex-col gap-4">
                        <div className="flex items-center gap-4">
                             <Avatar className="h-16 w-16 rounded-lg">
                                <AvatarImage src={suggestedLesson.imageUrl} className="rounded-lg" />
                                <AvatarFallback>{suggestedLesson.title.charAt(0)}</AvatarFallback>
                            </Avatar>
                            <div className="flex-1">
                                <h3 className="font-bold font-headline text-lg">{suggestion.lessonTitle}</h3>
                                <p className="text-sm text-primary font-medium">{suggestion.reason}</p>
                            </div>
                        </div>
                        <Link href={`/lessons/${suggestedLesson.slug}`} passHref>
                            <Button className="w-full">
                                Let's Go! <ArrowRight className="ml-2 h-4 w-4" />
                            </Button>
                        </Link>
                    </div>
                   )}
                </CardContent>
            </Card>
             <Card>
                <CardHeader>
                <CardTitle className="font-headline">Recent Achievements</CardTitle>
                </CardHeader>
                <CardContent className="grid gap-6">
                <div className="flex items-center gap-4">
                    <div className="p-2 bg-yellow-100 rounded-full">
                        <Star className="h-6 w-6 text-yellow-600" />
                    </div>
                    <div className="grid gap-1">
                    <p className="text-sm font-medium leading-none">"Safety Star" Badge</p>
                    <p className="text-sm text-muted-foreground">
                        Scored 100% on the Internet Safety quiz.
                    </p>
                    </div>
                    <div className="ml-auto text-sm text-muted-foreground">2d ago</div>
                </div>
                <div className="flex items-center gap-4">
                    <div className="p-2 bg-blue-100 rounded-full">
                        <BookOpen className="h-6 w-6 text-blue-600" />
                    </div>
                    <div className="grid gap-1">
                    <p className="text-sm font-medium leading-none">Finished "MS Office Basics"</p>
                    <p className="text-sm text-muted-foreground">
                        Completed all activities in the lesson.
                    </p>
                    </div>
                    <div className="ml-auto text-sm text-muted-foreground">4d ago</div>
                </div>
                <div className="flex items-center gap-4">
                    <div className="p-2 bg-orange-100 rounded-full">
                        <Flame className="h-6 w-6 text-orange-600" />
                    </div>
                    <div className="grid gap-1">
                    <p className="text-sm font-medium leading-none">5-Day Streak</p>
                    <p className="text-sm text-muted-foreground">
                        Logged in every day this week!
                    </p>
                    </div>
                    <div className="ml-auto text-sm text-muted-foreground">Today</div>
                </div>
                </CardContent>
            </Card>
        </div>
      </div>
    </AppLayout>
  );
}
