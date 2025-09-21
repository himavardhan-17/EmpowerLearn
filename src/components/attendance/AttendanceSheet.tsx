"use client";

import * as React from "react";
import { format } from "date-fns";
import { students, type Student } from "@/lib/data";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { Calendar } from "@/components/ui/calendar";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";

type AttendanceStatus = "present" | "absent";

export function AttendanceSheet() {
  const [date, setDate] = React.useState<Date | undefined>(new Date());
  const [attendance, setAttendance] = React.useState<
    Record<string, AttendanceStatus>
  >({});

  const selectedDateString = date ? format(date, "yyyy-MM-dd") : "";

  React.useEffect(() => {
    if (date) {
      const newAttendance: Record<string, AttendanceStatus> = {};
      students.forEach((student) => {
        const attendanceRecord = student.attendance.find(
          (a) => a.date === selectedDateString
        );
        newAttendance[student.id] = attendanceRecord?.status || 'absent';
      });
      setAttendance(newAttendance);
    }
  }, [date, selectedDateString]);

  const handleStatusChange = (studentId: string, status: AttendanceStatus) => {
    setAttendance((prev) => ({
      ...prev,
      [studentId]: status,
    }));
  };
  
  const presentCount = Object.values(attendance).filter(s => s === 'present').length;
  const absentCount = students.length - presentCount;

  return (
    <div className="grid gap-6 md:grid-cols-[280px_1fr]">
      <div>
        <Card>
            <CardHeader>
                <CardTitle className="font-headline">Select Date</CardTitle>
            </CardHeader>
            <CardContent className="p-0">
                <Calendar
                    mode="single"
                    selected={date}
                    onSelect={setDate}
                    className="rounded-md"
                />
            </CardContent>
        </Card>
      </div>
      <div>
        <Card>
          <CardHeader>
            <CardTitle className="font-headline">
              Attendance for {date ? format(date, "PPP") : "..."}
            </CardTitle>
            <CardDescription>
                <div className="flex items-center gap-4 mt-2">
                    <Badge variant="outline" className="bg-green-100 text-green-800 border-green-200">{presentCount} Present</Badge>
                    <Badge variant="outline" className="bg-red-100 text-red-800 border-red-200">{absentCount} Absent</Badge>
                </div>
            </CardDescription>
          </CardHeader>
          <CardContent>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Student</TableHead>
                  <TableHead>Class</TableHead>
                  <TableHead className="text-right">Status</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {students.map((student) => {
                  const status = attendance[student.id];
                  return (
                    <TableRow key={student.id}>
                      <TableCell>
                        <div className="flex items-center gap-3">
                          <Avatar>
                            <AvatarImage
                              src={student.avatarUrl}
                              alt={student.name}
                            />
                            <AvatarFallback>
                              {student.name.charAt(0)}
                            </AvatarFallback>
                          </Avatar>
                          <span className="font-medium">{student.name}</span>
                        </div>
                      </TableCell>
                      <TableCell>{student.class}</TableCell>
                      <TableCell className="text-right">
                        <div className="flex gap-2 justify-end">
                          <Button
                            size="sm"
                            variant={
                              status === "present" ? "default" : "outline"
                            }
                            onClick={() =>
                              handleStatusChange(student.id, "present")
                            }
                            className={cn(status === 'present' && "bg-green-600 hover:bg-green-700")}
                          >
                            Present
                          </Button>
                          <Button
                            size="sm"
                            variant={
                              status === "absent" ? "destructive" : "outline"
                            }
                            onClick={() =>
                              handleStatusChange(student.id, "absent")
                            }
                          >
                            Absent
                          </Button>
                        </div>
                      </TableCell>
                    </TableRow>
                  );
                })}
              </TableBody>
            </Table>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
