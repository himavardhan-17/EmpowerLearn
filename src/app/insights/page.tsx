
import { AppLayout } from "@/components/layout/AppLayout";
import { TeacherInsights } from "@/components/admin/TeacherInsights";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";

export default function InsightsPage() {
  return (
    <AppLayout>
      <div className="max-w-4xl mx-auto">
          <Card>
              <CardHeader>
                  <CardTitle className="font-headline text-2xl">AI Teacher Insights</CardTitle>
                  <CardDescription>
                      Generate AI-powered insights into student performance. The model will analyze progress data to identify students who may need extra help and common areas of difficulty across topics.
                  </CardDescription>
              </CardHeader>
              <CardContent>
                  <TeacherInsights />
              </CardContent>
          </Card>
      </div>
    </AppLayout>
  );
}
