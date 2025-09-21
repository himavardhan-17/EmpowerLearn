
import { AppLayout } from "@/components/layout/AppLayout";
import { StoryGenerator } from "@/components/student/StoryGenerator";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { PenSquare } from "lucide-react";

export default function CreativeCornerPage() {
  return (
    <AppLayout>
      <div className="max-w-4xl mx-auto">
        <Card>
          <CardHeader>
            <CardTitle className="font-headline text-2xl flex items-center gap-2">
              <PenSquare />
              Creative Corner: AI Storyteller
            </CardTitle>
            <CardDescription>
              Upload an image and let our creative AI write a short story inspired by it. Let your imagination run wild!
            </CardDescription>
          </CardHeader>
          <CardContent>
            <StoryGenerator />
          </CardContent>
        </Card>
      </div>
    </AppLayout>
  );
}
