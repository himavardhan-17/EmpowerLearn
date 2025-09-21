
'use client';

import { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { useAuth } from '@/context/AuthContext';
import { AppLayout } from "@/components/layout/AppLayout";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import { Badge } from '@/components/ui/badge';
import { StudentProgressChart } from '@/components/admin/StudentProgressChart';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import {
  GraduationCap,
  Users,
  BookOpen,
  Activity,
  Loader2,
} from 'lucide-react';
import { lessons, students, performanceData } from '@/lib/data';

function TeacherDashboard() {
  const totalStudents = students.length;
  const totalLessons = lessons.length;
  const averageProgress =
    performanceData.reduce((acc, s) => acc + s.progress, 0) /
    performanceData.length;

  return (
    <div className="flex flex-col gap-8">
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Total Students</CardTitle>
              <Users className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold font-headline">{totalStudents}</div>
              <p className="text-xs text-muted-foreground">+5 from last month</p>
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Lessons Available</CardTitle>
              <BookOpen className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold font-headline">{totalLessons}</div>
              <p className="text-xs text-muted-foreground">+2 new this week</p>
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Average Progress</CardTitle>
              <GraduationCap className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold font-headline">{averageProgress.toFixed(0)}%</div>
              <p className="text-xs text-muted-foreground">Across all students</p>
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Active Now</CardTitle>
              <Activity className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold font-headline">+12</div>
              <p className="text-xs text-muted-foreground">Students learning</p>
            </CardContent>
          </Card>
        </div>

        <div className="grid grid-cols-1 gap-8 lg:grid-cols-3">
          <Card className="lg:col-span-2">
            <CardHeader>
              <CardTitle className="font-headline">Student Performance</CardTitle>
              <CardDescription>
                Monthly progress of students across different subjects.
              </CardDescription>
            </CardHeader>
            <CardContent className="pl-2">
              <StudentProgressChart />
            </CardContent>
          </Card>
          <Card>
            <CardHeader>
              <CardTitle className="font-headline">Recent Activity</CardTitle>
            </CardHeader>
            <CardContent className="grid gap-6">
              <div className="flex items-center gap-4">
                <Avatar className="hidden h-9 w-9 sm:flex">
                  <AvatarImage src="https://picsum.photos/seed/10/100/100" alt="Avatar" />
                  <AvatarFallback>AG</AvatarFallback>
                </Avatar>
                <div className="grid gap-1">
                  <p className="text-sm font-medium leading-none">Anmol Gupta</p>
                  <p className="text-sm text-muted-foreground">
                    Completed "Internet Safety".
                  </p>
                </div>
                <div className="ml-auto text-sm text-muted-foreground">5m ago</div>
              </div>
              <div className="flex items-center gap-4">
                <Avatar className="hidden h-9 w-9 sm:flex">
                  <AvatarImage src="https://picsum.photos/seed/11/100/100" alt="Avatar" />
                  <AvatarFallback>PK</AvatarFallback>
                </Avatar>
                <div className="grid gap-1">
                  <p className="text-sm font-medium leading-none">Priya Kaur</p>
                  <p className="text-sm text-muted-foreground">
                    Started "MS Office Basics".
                  </p>
                </div>
                <div className="ml-auto text-sm text-muted-foreground">12m ago</div>
              </div>
               <div className="flex items-center gap-4">
                <Avatar className="hidden h-9 w-9 sm:flex">
                  <AvatarImage src="https://picsum.photos/seed/12/100/100" alt="Avatar" />
                  <AvatarFallback>RS</AvatarFallback>
                </Avatar>
                <div className="grid gap-1">
                  <p className="text-sm font-medium leading-none">Ravi Singh</p>
                  <p className="text-sm text-muted-foreground">
                    Scored 8/10 on "Typing Practice" quiz.
                  </p>
                </div>
                <div className="ml-auto text-sm text-muted-foreground">30m ago</div>
              </div>
               <div className="flex items-center gap-4">
                <Avatar className="hidden h-9 w-9 sm:flex">
                  <AvatarImage src="https://picsum.photos/seed/13/100/100" alt="Avatar" />
                  <AvatarFallback>SJ</AvatarFallback>
                </Avatar>
                <div className="grid gap-1">
                  <p className="text-sm font-medium leading-none">Simran Jeet</p>
                  <p className="text-sm text-muted-foreground">
                    Earned the "Quick Learner" badge.
                  </p>
                </div>
                <div className="ml-auto text-sm text-muted-foreground">1h ago</div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
  )
}

export default function DashboardPage() {
  const { currentUser, loading } = useAuth();
  const router = useRouter();

  useEffect(() => {
    if (!loading && currentUser) {
      const userRole = currentUser.role;
      const isStudent = userRole === 'student' || userRole === 'parent';

      if (isStudent) {
        router.replace('/student/dashboard');
      }
    }
  }, [currentUser, loading, router]);


  if (loading || !currentUser) {
     return (
       <AppLayout>
          <div className="flex h-full items-center justify-center">
            <Loader2 className="h-8 w-8 animate-spin text-primary" />
          </div>
       </AppLayout>
     )
  }

  const isTeacher = currentUser.role === 'teacher' || currentUser.role === 'admin';
  
  return (
    <AppLayout>
      {isTeacher ? <TeacherDashboard /> : null}
    </AppLayout>
  );
}

