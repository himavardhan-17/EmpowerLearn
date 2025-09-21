
import { AppLayout } from "@/components/layout/AppLayout";
import { AITutor } from "@/components/student/AITutor";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";

export default function AITutorPage() {
  return (
    <AppLayout>
      <div className="max-w-4xl mx-auto">
          <Card>
              <CardHeader>
                  <CardTitle className="font-headline text-2xl">Your AI Tutor</CardTitle>
                  <CardDescription>
                      Have a question? Ask EmpowerBot! Your personal AI mentor is here to help you with your lessons.
                  </CardDescription>
              </CardHeader>
              <CardContent>
                  <AITutor />
              </CardContent>
          </Card>
      </div>
    </AppLayout>
  );
}
