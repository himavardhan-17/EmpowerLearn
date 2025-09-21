
import { AppLayout } from "@/components/layout/AppLayout";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";

const assignments = [
    { id: 1, title: "Essay on Internet Safety", dueDate: "2024-10-25", status: "Submitted" },
    { id: 2, title: "Excel Spreadsheet for Budgets", dueDate: "2024-10-28", status: "Pending" },
    { id: 3, title: "Computer Hardware Presentation", dueDate: "2024-11-01", status: "Not Started" },
]

export default function StudentAssignmentsPage() {
  const getStatusClass = (status: string) => {
    switch (status) {
      case "Submitted":
        return "bg-green-100 text-green-800 border-green-200";
      case "Pending":
        return "bg-yellow-100 text-yellow-800 border-yellow-200";
      default:
        return "bg-gray-100 text-gray-800 border-gray-200";
    }
  };

  return (
    <AppLayout>
       <Card>
        <CardHeader>
          <CardTitle className="font-headline text-2xl">My Assignments</CardTitle>
          <CardDescription>A list of your current and past assignments.</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {assignments.map(assignment => (
              <Card key={assignment.id}>
                <CardContent className="p-4 flex justify-between items-center">
                  <div>
                    <h3 className="font-semibold">{assignment.title}</h3>
                    <p className="text-sm text-muted-foreground">Due: {assignment.dueDate}</p>
                  </div>
                  <div className="flex items-center gap-4">
                     <Badge variant="outline" className={cn(getStatusClass(assignment.status))}>
                        {assignment.status}
                    </Badge>
                    <Button variant="outline" size="sm" disabled={assignment.status === 'Submitted'}>
                        {assignment.status === 'Submitted' ? 'View' : 'Start'}
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </CardContent>
      </Card>
    </AppLayout>
  );
}
