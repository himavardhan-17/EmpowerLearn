"use client";

import { useState } from "react";
import { summarizeLessonContent } from "@/ai/flows/summarize-lesson-content";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Sparkles, Loader2 } from "lucide-react";
import { Skeleton } from "../ui/skeleton";

const exampleContent = `A computer is an electronic device that manipulates information, or data. It has the ability to store, retrieve, and process data. You can use a computer to type documents, send email, play games, and browse the Web. It's composed of hardware and software. Hardware is any part of your computer that has a physical structure, such as the keyboard or mouse. It also includes all of the computer's internal parts, which you can see in the image below. Software is any set of instructions that tells the hardware what to do and how to do it. Examples of software include web browsers, games, and word processors.`;

export function SummarizationTool() {
  const [lessonContent, setLessonContent] = useState(exampleContent);
  const [summary, setSummary] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSummarize = async () => {
    if (!lessonContent.trim()) {
      setError("Please enter some content to summarize.");
      return;
    }

    setIsLoading(true);
    setError(null);
    setSummary("");

    try {
      const result = await summarizeLessonContent({ lessonContent });
      setSummary(result.summary);
    } catch (e) {
      console.error(e);
      setError("Failed to generate summary. Please try again.");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="space-y-6">
      <div>
        <Textarea
          placeholder="Paste your lesson content here..."
          value={lessonContent}
          onChange={(e) => setLessonContent(e.target.value)}
          rows={10}
          className="text-base"
        />
      </div>
      <div>
        <Button onClick={handleSummarize} disabled={isLoading}>
          {isLoading ? (
            <Loader2 className="mr-2 h-4 w-4 animate-spin" />
          ) : (
            <Sparkles className="mr-2 h-4 w-4" />
          )}
          Summarize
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

      {summary && !isLoading && (
        <Card className="bg-primary/10 border-primary/20">
          <CardHeader>
            <CardTitle className="font-headline text-xl flex items-center gap-2">
              <Sparkles className="text-primary"/>
              Generated Summary
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className="whitespace-pre-wrap">{summary}</p>
          </CardContent>
        </Card>
      )}
    </div>
  );
}
