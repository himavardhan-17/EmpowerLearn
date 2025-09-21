
import { AppLayout } from "@/components/layout/AppLayout";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { PlusCircle } from "lucide-react";

const assignments = [
    { id: 1, title: "Essay on Internet Safety", class: "8th Grade", dueDate: "2024-10-25" },
    { id: 2, title: "Excel Spreadsheet for Budgets", class: "9th Grade", dueDate: "2024-10-28" },
    { id: 3, title: "Computer Hardware Presentation", class: "7th Grade", dueDate: "2024-11-01" },
]

export default function TeacherAssignmentsPage() {
  return (
    <AppLayout>
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-2xl font-bold font-headline">Assignments</h1>
        <Button>
          <PlusCircle className="mr-2 h-4 w-4" />
          Create Assignment
        </Button>
      </div>

       <Card>
        <CardHeader>
          <CardTitle>Existing Assignments</CardTitle>
          <CardDescription>A list of assignments you have created.</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {assignments.map(assignment => (
              <Card key={assignment.id}>
                <CardContent className="p-4 flex justify-between items-center">
                  <div>
                    <h3 className="font-semibold">{assignment.title}</h3>
                    <p className="text-sm text-muted-foreground">{assignment.class} - Due: {assignment.dueDate}</p>
                  </div>
                  <Button variant="outline" size="sm">View Submissions</Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </CardContent>
      </Card>
    </AppLayout>
  );
}
