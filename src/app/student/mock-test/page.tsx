
import { AppLayout } from "@/components/layout/AppLayout";
import { MockTest } from "@/components/student/MockTest";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { mockTest } from "@/lib/data";

export default function MockTestPage() {
  return (
    <AppLayout>
      <div className="max-w-4xl mx-auto">
        <Card>
          <CardHeader>
            <CardTitle className="font-headline text-2xl">
              Final Exam Mock Test
            </CardTitle>
            <CardDescription>
              Check your knowledge with this practice test to prepare for the
              final, proctored exam.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <MockTest quiz={mockTest} />
          </CardContent>
        </Card>
      </div>
    </AppLayout>
  );
}
