
"use client";

import { useState } from 'react';
import { AppLayout } from '@/components/layout/AppLayout';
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
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Badge } from '@/components/ui/badge';
import { students as initialStudents, Student } from '@/lib/data';
import { Progress } from '@/components/ui/progress';
import { cn } from '@/lib/utils';
import { Button } from '@/components/ui/button';
import { PlusCircle, Sparkles, Loader2 } from 'lucide-react';
import { generateStudentAvatar } from '@/ai/flows/generate-student-avatar';
import { useToast } from '@/hooks/use-toast';
import { Input } from '@/components/ui/input';

export default function StudentsPage() {
    const [students, setStudents] = useState<Student[]>(initialStudents);
    const [newStudentName, setNewStudentName] = useState("");
    const [isGenerating, setIsGenerating] = useState(false);
    const { toast } = useToast();

    const handleAddStudent = async () => {
        if (!newStudentName) return;
        setIsGenerating(true);

        try {
            const avatarResult = await generateStudentAvatar({ name: newStudentName });
            
            const newStudent: Student = {
                id: `student-${Date.now()}`,
                name: newStudentName,
                class: `${Math.floor(Math.random() * 4) + 7}th Grade`, // Random grade 7-10
                avatarUrl: avatarResult.avatarDataUri,
                progress: 0,
                status: 'On Track',
                attendance: [],
            };

            setStudents(prev => [newStudent, ...prev]);
            setNewStudentName("");
            toast({
                title: "Student Added!",
                description: `${newStudentName} has been added with a new AI-generated avatar.`
            });

        } catch (e) {
            console.error(e);
            toast({
                title: "Avatar Generation Failed",
                description: "Could not generate an avatar. A default will be used.",
                variant: "destructive"
            });
             const newStudent: Student = {
                id: `student-${Date.now()}`,
                name: newStudentName,
                class: `${Math.floor(Math.random() * 4) + 7}th Grade`,
                avatarUrl: `https://picsum.photos/seed/${Date.now()}/100/100`,
                progress: 0,
                status: 'On Track',
                attendance: [],
            };
            setStudents(prev => [newStudent, ...prev]);
        } finally {
            setIsGenerating(false);
        }
    }


  return (
    <AppLayout>
      <Card>
        <CardHeader>
          <CardTitle className="font-headline">Students</CardTitle>
          <CardDescription>
            A list of all students in the learning program. Add a new student to see AI avatar generation in action.
          </CardDescription>
        </CardHeader>
        <CardContent>
            <div className="flex items-center gap-2 mb-4 p-4 border rounded-lg bg-primary/5">
                <Input 
                    placeholder="Enter new student's name"
                    value={newStudentName}
                    onChange={(e) => setNewStudentName(e.target.value)}
                    disabled={isGenerating}
                />
                <Button onClick={handleAddStudent} disabled={isGenerating || !newStudentName}>
                    {isGenerating ? <Loader2 className="mr-2 h-4 w-4 animate-spin"/> : <PlusCircle className="mr-2 h-4 w-4" />}
                     Add Student
                </Button>
                 <Sparkles className="text-primary h-5 w-5" />
            </div>

          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Name</TableHead>
                <TableHead className="hidden sm:table-cell">Class</TableHead>
                <TableHead>Progress</TableHead>
                <TableHead className="hidden md:table-cell">Status</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {students.map((student) => (
                <TableRow key={student.id}>
                  <TableCell>
                    <div className="flex items-center gap-3">
                      <Avatar>
                        <AvatarImage src={student.avatarUrl} alt={student.name} />
                        <AvatarFallback>
                          {student.name.charAt(0)}
                        </AvatarFallback>
                      </Avatar>
                      <span className="font-medium">{student.name}</span>
                    </div>
                  </TableCell>
                  <TableCell className="hidden sm:table-cell">{student.class}</TableCell>
                  <TableCell>
                    <div className="flex items-center gap-2">
                      <Progress value={student.progress} className="h-2 w-24" />
                      <span>{student.progress}%</span>
                    </div>
                  </TableCell>
                  <TableCell className="hidden md:table-cell">
                    <Badge
                      variant="outline"
                      className={cn(
                        student.status === 'Exceeding' &&
                          'bg-green-100 text-green-800 border-green-200',
                        student.status === 'On Track' &&
                          'bg-blue-100 text-blue-800 border-blue-200',
                        student.status === 'Needs Help' &&
                          'bg-yellow-100 text-yellow-800 border-yellow-200'
                      )}
                    >
                      {student.status}
                    </Badge>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </AppLayout>
  );
}
