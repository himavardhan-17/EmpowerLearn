
"use client";

import { useState } from "react";
import { generateInsightsForTeachers } from "@/ai/flows/generate-insights-for-teachers";
import { students, performanceData } from "@/lib/data";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Sparkles, Loader2 } from "lucide-react";
import { Skeleton } from "../ui/skeleton";

function parseInsightsToHtml(text: string) {
    return text
        .split('\n')
        .map(line => {
            line = line.trim();
            if (line.startsWith('###')) {
                return `<h4 class="font-headline text-lg mt-4 mb-2">${line.substring(3).trim()}</h4>`;
            }
            if (line.startsWith('##')) {
                return `<h3 class="font-headline text-xl mt-6 mb-3 border-b pb-2">${line.substring(2).trim()}</h3>`;
            }
            if (line.startsWith('#')) {
                return `<h2 class="font-headline text-2xl mt-8 mb-4 border-b pb-2">${line.substring(1).trim()}</h2>`;
            }
            if (line.startsWith('- ')) {
                return `<li class="ml-4 mb-2">${line.substring(2).trim()}</li>`;
            }
            if (line.startsWith('* ')) {
                return `<li class="ml-4 mb-2">${line.substring(2).trim()}</li>`;
            }
            if (line === '') {
                return '<br />';
            }
            return `<p>${line}</p>`;
        })
        .join('');
}


export function TeacherInsights() {
  const [insights, setInsights] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleGenerateInsights = async () => {
    setIsLoading(true);
    setError(null);
    setInsights("");

    try {
      // Group students by class
      const studentsByClass: Record<string, typeof students> = {};
      students.forEach(s => {
        if (!studentsByClass[s.class]) {
          studentsByClass[s.class] = [];
        }
        studentsByClass[s.class].push(s);
      });

      let studentPerformance = "";
      for (const grade in studentsByClass) {
        studentPerformance += `\n--- ${grade} ---\n`;
        studentPerformance += studentsByClass[grade].map(s => `Student: ${s.name}, Progress: ${s.progress}%, Status: ${s.status}`).join('\n');
      }

      // Format lesson performance data
      const lessonPerformance = performanceData.map(p => `Subject: ${p.subject}, 7th Grade Avg: ${p['7th Grade']}%, 8th Grade Avg: ${p['8th Grade']}%, 9th Grade Avg: ${p['9th Grade']}%, 10th Grade Avg: ${p['10th Grade']}%`).join('\n');
      
      const combinedData = `
        Overall Student Stats by Grade:
        ${studentPerformance}

        Overall Subject Performance by Grade:
        ${lessonPerformance}

        Please provide insights in a structured format. For each grade level (7th, 8th, 9th, 10th), use a main heading (e.g., "## 7th Grade Insights").
        Under each grade, identify students with a 'Needs Help' status.
        For each of these students, create a separate bullet point. Do not merge them into a paragraph.
        Each bullet point should be in the format: "- **Student Name** (Progress: [Progress]%) - [Brief, one-sentence reason for struggle based on the provided data]."

        Example Format:
        ## 8th Grade Insights
        ### Struggling Students
        - **Ravi Singh** (Progress: 45%) - Showing low progress in overall subjects compared to peers.
        - **Another Student** (Progress: 40%) - May be having difficulty with practical application topics.
        `;

      const result = await generateInsightsForTeachers({ studentPerformanceData: combinedData });
      setInsights(result.insights);
    } catch (e) {
      console.error(e);
      setError("Failed to generate insights. Please try again.");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="space-y-6">
      <div>
        <Button onClick={handleGenerateInsights} disabled={isLoading}>
          {isLoading ? (
            <Loader2 className="mr-2 h-4 w-4 animate-spin" />
          ) : (
            <Sparkles className="mr-2 h-4 w-4" />
          )}
          Generate Insights
        </Button>
      </div>

      {error && (
        <div className="text-destructive-foreground bg-destructive p-3 rounded-md">
          {error}
        </div>
      )}

      {isLoading && (
         <Card>
            <CardHeader>
                <CardTitle className="font-headline">
                    <Skeleton className="h-6 w-1/4" />
                </CardTitle>
            </CardHeader>
            <CardContent className="space-y-2">
                <Skeleton className="h-4 w-full" />
                <Skeleton className="h-4 w-full" />
                <Skeleton className="h-4 w-3/4" />
            </CardContent>
        </Card>
      )}

      {insights && !isLoading && (
        <Card className="bg-primary/10 border-primary/20">
          <CardHeader>
            <CardTitle className="font-headline text-xl flex items-center gap-2">
              <Sparkles className="text-primary"/>
              Generated Insights
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="prose prose-sm dark:prose-invert max-w-none" dangerouslySetInnerHTML={{ __html: parseInsightsToHtml(insights) }} />
          </CardContent>
        </Card>
      )}
    </div>
  );
}
