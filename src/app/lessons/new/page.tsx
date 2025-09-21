
import { AppLayout } from "@/components/layout/AppLayout";
import { LessonCreator } from "@/components/lessons/LessonCreator";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

export default function NewLessonPage() {
  return (
    <AppLayout>
      <div className="max-w-4xl mx-auto">
        <Card>
          <CardHeader>
            <CardTitle className="font-headline text-2xl">
              Create a New Lesson
            </CardTitle>
            <CardDescription>
              Fill out the form below to add a new lesson, including content, an
              optional video, and a quiz.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <LessonCreator />
          </CardContent>
        </Card>
      </div>
    </AppLayout>
  );
}
