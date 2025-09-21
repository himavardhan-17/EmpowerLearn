
"use client";

import { AppLayout } from "@/components/layout/AppLayout";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { PlusCircle, Upload, Sparkles, Loader2 } from "lucide-react";
import { useState } from "react";
import { Textarea } from "@/components/ui/textarea";
import { generateQuestionsFromPdf } from "@/ai/flows/questions-from-pdf";
import { useToast } from "@/hooks/use-toast";


type Question = {
    type: 'mcq' | 'paragraph';
    question: string;
    options?: string[];
    answer?: string;
};

export default function TeacherExamsPage() {
    const [pdfFile, setPdfFile] = useState<File | null>(null);
    const [isGenerating, setIsGenerating] = useState(false);
    const [generatedQuestions, setGeneratedQuestions] = useState<Question[]>([]);
    const { toast } = useToast();

    const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0];
        if (file && file.type === "application/pdf") {
            setPdfFile(file);
        } else {
            toast({
                title: "Invalid File Type",
                description: "Please upload a PDF file.",
                variant: "destructive"
            });
        }
    };

    const handleGenerateQuestions = async () => {
        if (!pdfFile) return;

        setIsGenerating(true);
        setGeneratedQuestions([]);
        
        try {
            const reader = new FileReader();
            reader.readAsDataURL(pdfFile);
            reader.onload = async () => {
                const base64Pdf = reader.result as string;
                const result = await generateQuestionsFromPdf({ document: base64Pdf });
                setGeneratedQuestions(result.questions);
                toast({
                    title: "Questions Generated!",
                    description: "The AI has created exam questions from your document."
                });
            };
        } catch (e) {
            console.error(e);
            toast({
                title: "Generation Failed",
                description: "The AI was unable to generate questions from this PDF.",
                variant: "destructive"
            })
        } finally {
            setIsGenerating(false);
        }
    };

  return (
    <AppLayout>
        <div className="max-w-4xl mx-auto space-y-8">
            <Card>
                <CardHeader>
                    <CardTitle className="font-headline text-2xl">
                    Create a New Exam
                    </CardTitle>
                    <CardDescription>
                    Add questions manually or let AI generate them from a PDF document.
                    </CardDescription>
                </CardHeader>
                <CardContent className="space-y-6">
                    <Button className="w-full">
                        <PlusCircle className="mr-2 h-4 w-4" />
                        Add Questions Manually (Coming Soon)
                    </Button>
                    <div className="relative">
                        <div className="absolute inset-0 flex items-center">
                            <span className="w-full border-t" />
                        </div>
                        <div className="relative flex justify-center text-xs uppercase">
                            <span className="bg-background px-2 text-muted-foreground">
                            Or
                            </span>
                        </div>
                    </div>
                     <Card className="bg-primary/5 border-dashed border-primary/20">
                        <CardHeader>
                            <CardTitle className="flex items-center gap-2 text-xl"><Sparkles className="text-primary"/> AI Question Generator</CardTitle>
                            <CardDescription>Upload a PDF of your lesson notes or textbook chapter.</CardDescription>
                        </CardHeader>
                        <CardContent className="flex flex-col items-center gap-4">
                             <div className="flex gap-2 w-full">
                                <label htmlFor="pdf-upload" className="flex-1 cursor-pointer">
                                    <div className="border-2 border-dashed rounded-md p-2 text-center text-sm text-muted-foreground hover:bg-accent">
                                        {pdfFile ? `Selected: ${pdfFile.name}` : "Click to upload a PDF"}
                                    </div>
                                    <input id="pdf-upload" type="file" className="sr-only" accept=".pdf" onChange={handleFileChange} />
                                </label>
                                <Button onClick={handleGenerateQuestions} disabled={isGenerating || !pdfFile}>
                                    {isGenerating ? <Loader2 className="mr-2 h-4 w-4 animate-spin"/> : <Upload className="mr-2 h-4 w-4" />}
                                    Generate
                                </Button>
                             </div>
                        </CardContent>
                    </Card>
                </CardContent>
            </Card>

            {generatedQuestions.length > 0 && (
                 <Card>
                    <CardHeader>
                        <CardTitle className="font-headline text-2xl">Generated Questions</CardTitle>
                        <CardDescription>Review the questions generated by the AI. You can edit them before saving.</CardDescription>
                    </CardHeader>
                    <CardContent className="space-y-4">
                        {generatedQuestions.map((q, index) => (
                            <Card key={index} className="p-4">
                                <p className="font-semibold mb-2">Q{index + 1}: {q.question}</p>
                                {q.type === 'mcq' && q.options && (
                                    <div className="space-y-1 text-sm ml-4">
                                        {q.options.map((opt, i) => (
                                            <p key={i} className={q.answer === opt ? 'text-green-600 font-bold' : ''}>
                                               - {opt} {q.answer === opt && '(Correct)'}
                                            </p>
                                        ))}
                                    </div>
                                )}
                                {q.type === 'paragraph' && (
                                    <div className="ml-4">
                                        <p className="text-sm font-semibold text-muted-foreground">Model Answer:</p>
                                        <p className="text-sm p-2 bg-muted rounded-md">{q.answer}</p>
                                    </div>
                                )}
                            </Card>
                        ))}
                    </CardContent>
                </Card>
            )}
      </div>
    </AppLayout>
  );
}
