
import { AppLayout } from "@/components/layout/AppLayout";
import { SummarizationTool } from "@/components/admin/SummarizationTool";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";

export default function SummarizerPage() {
  return (
    <AppLayout>
      <div className="max-w-4xl mx-auto">
          <Card>
              <CardHeader>
                  <CardTitle className="font-headline text-2xl">Lesson Summarization Tool</CardTitle>
                  <CardDescription>
                      Use generative AI to summarize long lesson plans or reading passages. Paste the content below and click 'Summarize'.
                  </CardDescription>
              </CardHeader>
              <CardContent>
                  <SummarizationTool />
              </CardContent>
          </Card>
      </div>
    </AppLayout>
  );
}
