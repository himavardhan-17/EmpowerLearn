
'use client';

import { AppLayout } from "@/components/layout/AppLayout";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Calendar } from "@/components/ui/calendar";
import { students } from "@/lib/data";
import { Badge } from "@/components/ui/badge";
import { Check, X, Sparkles, Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useState } from "react";
import { useAuth } from "@/context/AuthContext";
import { generateAttendanceInsights } from "@/ai/flows/generate-attendance-insights";
import { Skeleton } from "@/components/ui/skeleton";


export default function StudentAttendancePage() {
  const { currentUser } = useAuth();
  // Mocking the logged-in student. In a real app, this would come from auth context.
  const student = students.find(s => s.id === currentUser?.studentIds?.[0] || s.id === currentUser?.id) || students[1];

  const attendanceByMonth: Record<string, typeof student.attendance> = {};
  student.attendance.forEach(record => {
      const month = new Date(record.date).toLocaleString('default', { month: 'long', year: 'numeric' });
      if (!attendanceByMonth[month]) {
          attendanceByMonth[month] = [];
      }
      attendanceByMonth[month].push(record);
  })

  const presentDays = student.attendance.filter(a => a.status === 'present').length;
  const absentDays = student.attendance.filter(a => a.status === 'absent').length;
  const totalDays = student.attendance.length;
  const attendancePercentage = totalDays > 0 ? (presentDays / totalDays) * 100 : 0;

  const [insights, setInsights] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const handleGenerateInsights = async () => {
    setIsLoading(true);
    setInsights('');
    try {
        const result = await generateAttendanceInsights({
            studentName: student.name,
            presentDays,
            absentDays,
            attendancePercentage,
        });
        setInsights(result.insight);
    } catch (e) {
        console.error(e);
        setInsights("Sorry, I was unable to generate insights at this time.");
    }
    setIsLoading(false);
  }


  return (
    <AppLayout>
      <div className="flex flex-col gap-8">
         <Card>
            <CardHeader>
                <CardTitle className="font-headline text-2xl">My Attendance</CardTitle>
                <CardDescription>Here is your attendance summary. Ask the AI for insights!</CardDescription>
            </CardHeader>
            <CardContent className="grid gap-4 md:grid-cols-3">
                 <Card className="p-4 flex flex-col justify-center items-center gap-2">
                    <div className="text-4xl font-bold font-headline">{attendancePercentage.toFixed(0)}%</div>
                    <div className="text-sm text-muted-foreground">Overall Attendance</div>
                </Card>
                <Card className="p-4 flex flex-col justify-center items-center gap-2 bg-green-50 dark:bg-green-900/20">
                    <div className="text-4xl font-bold font-headline text-green-700 dark:text-green-400">{presentDays}</div>
                    <div className="text-sm text-green-600 dark:text-green-500">Days Present</div>
                </Card>
                 <Card className="p-4 flex flex-col justify-center items-center gap-2 bg-red-50 dark:bg-red-900/20">
                    <div className="text-4xl font-bold font-headline text-red-700 dark:text-red-400">{absentDays}</div>
                    <div className="text-sm text-red-600 dark:text-red-500">Days Absent</div>
                </Card>
            </CardContent>
         </Card>
        
        <Card>
            <CardHeader>
                 <CardTitle className="font-headline flex items-center gap-2"><Sparkles className="text-primary"/> AI Attendance Coach</CardTitle>
                 <CardDescription>Get personalized feedback on your attendance record.</CardDescription>
            </CardHeader>
            <CardContent className="flex flex-col items-center gap-4">
                <Button onClick={handleGenerateInsights} disabled={isLoading}>
                    {isLoading ? <Loader2 className="mr-2 h-4 w-4 animate-spin"/> : <Sparkles className="mr-2 h-4 w-4"/>}
                    What does my attendance mean?
                </Button>
                {isLoading && <Skeleton className="h-8 w-3/4" />}
                {insights && (
                    <div className="mt-4 p-4 bg-primary/10 rounded-lg text-center">
                        <p className="text-primary-foreground">{insights}</p>
                    </div>
                )}
            </CardContent>
        </Card>

        <Card>
            <CardHeader>
                <CardTitle>Calendar View</CardTitle>
            </CardHeader>
          <CardContent className="flex justify-center">
            <Calendar
                mode="multiple"
                selected={student.attendance.filter(a => a.status === 'present').map(a => new Date(a.date))}
                modifiers={{
                    absent: student.attendance.filter(a => a.status === 'absent').map(a => new Date(a.date))
                }}
                modifiersClassNames={{
                    selected: 'bg-green-500 text-white hover:bg-green-600',
                    absent: 'bg-red-500 text-white hover:bg-red-600',
                    today: 'bg-primary text-primary-foreground'
                }}
                className="p-0"
             />
          </CardContent>
        </Card>
      </div>
    </AppLayout>
  );
}
