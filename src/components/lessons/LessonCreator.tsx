
"use client";

import { useState } from "react";
import { useForm, useFieldArray, FormProvider } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { Button } from "@/components/ui/button";
import {
  Form,
  FormControl,
  FormDescription,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Separator } from "@/components/ui/separator";
import { Trash2, PlusCircle, Sparkles, Loader2, Video, Image as ImageIcon } from "lucide-react";
import { RadioGroup, RadioGroupItem } from "../ui/radio-group";
import { useToast } from "@/hooks/use-toast";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "../ui/card";
import { generateLessonFromTopic } from "@/ai/flows/generate-lesson-from-topic";
import { generateVideoFromText } from "@/ai/flows/generate-video-from-text";
import { generateLessonFromImage } from "@/ai/flows/generate-lesson-from-image";
import { Alert, AlertDescription, AlertTitle } from "../ui/alert";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"


const quizQuestionSchema = z.object({
  question_en: z.string().min(1, "Question is required."),
  options_en: z
    .array(z.string().min(1, "Option cannot be empty."))
    .min(2, "At least two options are required."),
  correctAnswerIndex: z.string().refine(val => val !== undefined && val !== null, { message: "You must select a correct answer."}),
});

const lessonSchema = z.object({
  title: z.string().min(1, "Title is required."),
  description: z.string().min(1, "Description is required."),
  content_en: z.string().min(1, "Lesson content is required."),
  videoUrl: z.string().url("Must be a valid URL.").optional().or(z.literal('')),
  quiz: z.object({
    questions: z.array(quizQuestionSchema),
  }),
});

type LessonFormValues = z.infer<typeof lessonSchema>;

export function LessonCreator() {
  const { toast } = useToast();
  const form = useForm<LessonFormValues>({
    resolver: zodResolver(lessonSchema),
    defaultValues: {
      title: "",
      description: "",
      content_en: "",
      videoUrl: "",
      quiz: {
        questions: [],
      },
    },
  });

  const { fields, append, remove } = useFieldArray({
    control: form.control,
    name: "quiz.questions",
  });
  
  const [isGenerating, setIsGenerating] = useState(false);
  const [topic, setTopic] = useState("");

  const [isVideoGenerating, setIsVideoGenerating] = useState(false);
  const [videoPrompt, setVideoPrompt] = useState("");
  const [generatedVideo, setGeneratedVideo] = useState("");

  const [isGeneratingFromImage, setIsGeneratingFromImage] = useState(false);
  const [imageFile, setImageFile] = useState<File | null>(null);
  const [imageBase64, setImageBase64] = useState<string | null>(null);

  const handleGenerateLesson = async () => {
    if (!topic) return;
    setIsGenerating(true);
    try {
        const result = await generateLessonFromTopic({ topic });
        form.setValue("title", result.title);
        form.setValue("description", result.description);
        form.setValue("content_en", result.content_en);
        
        // Clear existing questions and add the new one
        remove();
        append({
            question_en: result.quizQuestion.question_en,
            options_en: result.quizQuestion.options_en,
            correctAnswerIndex: String(result.quizQuestion.correctAnswerIndex),
        });

        toast({
            title: "Lesson Generated!",
            description: "The AI has created a draft for your lesson."
        })
    } catch (e) {
        console.error(e);
        toast({
            title: "Generation Failed",
            description: "The AI was unable to generate a lesson for this topic.",
            variant: "destructive"
        })
    }
    setIsGenerating(false);
  }

  const handleGenerateVideo = async () => {
    if (!videoPrompt) return;
    setIsVideoGenerating(true);
    setGeneratedVideo("");
    try {
        const result = await generateVideoFromText({ prompt: videoPrompt });
        setGeneratedVideo(result.videoDataUri);
        form.setValue("videoUrl", result.videoDataUri);
        toast({
            title: "Video Generated!",
            description: "AI-generated video has been added to the lesson."
        })
    } catch(e) {
        console.error(e);
        toast({
            title: "Video Generation Failed",
            description: "Sorry, the AI couldn't create a video for that prompt. Please try again.",
            variant: "destructive"
        })
    } finally {
        setIsVideoGenerating(false);
    }
  }

  const handleImageFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setImageFile(file);
      const reader = new FileReader();
      reader.onloadend = () => {
        setImageBase64(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleGenerateFromImage = async () => {
    if (!imageBase64) return;
    setIsGeneratingFromImage(true);
    try {
        const result = await generateLessonFromImage({ image: imageBase64 });
        form.setValue("title", result.title);
        form.setValue("content_en", result.content);
        form.setValue("description", "A lesson inspired by an image."); // Simple description
        toast({
            title: "Lesson Content Generated!",
            description: "The AI has created lesson content from your image."
        })
    } catch(e) {
        console.error(e);
        toast({
            title: "Image Analysis Failed",
            description: "The AI could not generate content from this image.",
            variant: "destructive"
        });
    } finally {
        setIsGeneratingFromImage(false);
    }
  }

  function onSubmit(data: LessonFormValues) {
    console.log(data);
    // In a real application, you would send this data to your backend/database.
    toast({
      title: "Lesson Created (Simulated)",
      description: "The new lesson has been logged to the console.",
    });
    form.reset();
  }

  return (
    <Tabs defaultValue="manual">
        <TabsList className="grid w-full grid-cols-2">
            <TabsTrigger value="manual">Create Manually</TabsTrigger>
            <TabsTrigger value="ai"><Sparkles className="mr-2 h-4 w-4"/>AI Lesson Generator</TabsTrigger>
        </TabsList>
        <TabsContent value="ai">
            <Card className="mt-6 border-primary/20">
                <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                        <Sparkles className="text-primary"/> AI Lesson Generator
                    </CardTitle>
                    <CardDescription>
                        Let AI do the heavy lifting. Provide a topic or an image, and the AI will draft the entire lesson for you.
                    </CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                    <Tabs defaultValue="topic">
                        <TabsList className="grid w-full grid-cols-2">
                            <TabsTrigger value="topic">From Topic</TabsTrigger>
                            <TabsTrigger value="image">From Image</TabsTrigger>
                        </TabsList>
                        <TabsContent value="topic" className="pt-4">
                             <div className="space-y-2">
                                <Label htmlFor="ai-topic">Lesson Topic</Label>
                                <div className="flex gap-2">
                                    <Input 
                                        id="ai-topic"
                                        placeholder="e.g., 'What is a CPU?'"
                                        value={topic}
                                        onChange={(e) => setTopic(e.target.value)}
                                        disabled={isGenerating}
                                    />
                                    <Button onClick={handleGenerateLesson} disabled={isGenerating || !topic}>
                                        {isGenerating ? <Loader2 className="animate-spin" /> : <Sparkles />}
                                        <span className="ml-2">Generate</span>
                                    </Button>
                                </div>
                                <FormDescription>Enter a topic, and the AI will create the title, content, and a quiz question.</FormDescription>
                            </div>
                        </TabsContent>
                        <TabsContent value="image" className="pt-4">
                            <div className="space-y-2">
                                <Label>Upload an Image</Label>
                                <div className="flex gap-2 items-start">
                                    <Input type="file" accept="image/*" onChange={handleImageFileChange} disabled={isGeneratingFromImage} />
                                    <Button onClick={handleGenerateFromImage} disabled={isGeneratingFromImage || !imageBase64}>
                                        {isGeneratingFromImage ? <Loader2 className="animate-spin" /> : <ImageIcon />}
                                         <span className="ml-2">Generate</span>
                                    </Button>
                                </div>
                                <FormDescription>The AI will analyze the image and generate a title and content.</FormDescription>
                            </div>
                        </TabsContent>
                    </Tabs>
                </CardContent>
            </Card>
        </TabsContent>
        <TabsContent value="manual">
        <FormProvider {...form}>
        <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8 mt-6">
            <FormField
            control={form.control}
            name="title"
            render={({ field }) => (
                <FormItem>
                <FormLabel>Lesson Title</FormLabel>
                <FormControl>
                    <Input placeholder="e.g., Understanding Spreadsheets" {...field} />
                </FormControl>
                <FormMessage />
                </FormItem>
            )}
            />
            <FormField
            control={form.control}
            name="description"
            render={({ field }) => (
                <FormItem>
                <FormLabel>Lesson Description</FormLabel>
                <FormControl>
                    <Textarea
                    placeholder="A brief summary of what this lesson covers."
                    {...field}
                    />
                </FormControl>
                <FormMessage />
                </FormItem>
            )}
            />
            <FormField
            control={form.control}
            name="content_en"
            render={({ field }) => (
                <FormItem>
                <FormLabel>Lesson Content (HTML supported)</FormLabel>
                <FormControl>
                    <Textarea
                    rows={10}
                    placeholder="<p>Start writing your lesson content here...</p>"
                    {...field}
                    />
                </FormControl>
                <FormMessage />
                </FormItem>
            )}
            />

            <Separator />

             <Card>
                <CardHeader>
                    <CardTitle>Video Content</CardTitle>
                    <CardDescription>Add a video to your lesson, either by URL or by generating one with AI.</CardDescription>
                </CardHeader>
                <CardContent>
                     <Tabs defaultValue="url">
                        <TabsList className="grid w-full grid-cols-2">
                            <TabsTrigger value="url">From URL</TabsTrigger>
                            <TabsTrigger value="ai-video"><Sparkles className="mr-2 h-4 w-4"/>Generate Video</TabsTrigger>
                        </TabsList>
                        <TabsContent value="url" className="pt-4">
                            <FormField
                            control={form.control}
                            name="videoUrl"
                            render={({ field }) => (
                                <FormItem>
                                <FormLabel>Video URL</FormLabel>
                                <FormControl>
                                    <Input placeholder="https://www.youtube.com/watch?v=..." {...field} />
                                </FormControl>
                                <FormDescription>
                                    Provide a link to a YouTube, Vimeo, or other video source.
                                </FormDescription>
                                <FormMessage />
                                </FormItem>
                            )}
                            />
                        </TabsContent>
                        <TabsContent value="ai-video" className="pt-4 space-y-4">
                            <div className="space-y-2">
                                <Label htmlFor="ai-video-prompt">Video Prompt</Label>
                                <div className="flex gap-2">
                                    <Input
                                        id="ai-video-prompt"
                                        placeholder="A majestic dragon soaring over a mystical forest"
                                        value={videoPrompt}
                                        onChange={(e) => setVideoPrompt(e.target.value)}
                                        disabled={isVideoGenerating}
                                    />
                                    <Button type="button" onClick={handleGenerateVideo} disabled={isVideoGenerating || !videoPrompt}>
                                        {isVideoGenerating ? <Loader2 className="animate-spin"/> : <Video />}
                                        <span className="ml-2">Generate</span>
                                    </Button>
                                </div>
                            </div>
                            {isVideoGenerating && (
                                <Alert>
                                    <Loader2 className="h-4 w-4 animate-spin" />
                                    <AlertTitle>Generating Video...</AlertTitle>
                                    <AlertDescription>
                                    This can take up to a minute. Please be patient.
                                    </AlertDescription>
                                </Alert>
                            )}
                             {generatedVideo && (
                                <div>
                                    <Label>Generated Video Preview</Label>
                                    <video src={generatedVideo} controls className="w-full rounded-md mt-2" />
                                </div>
                            )}
                        </TabsContent>
                     </Tabs>
                </CardContent>
             </Card>

            <Separator />

            <Card>
                <CardHeader>
                    <CardTitle>Quiz Builder</CardTitle>
                    <CardDescription>Add questions and answers for the lesson quiz.</CardDescription>
                </CardHeader>
                <CardContent className="space-y-6">
                    {fields.map((field, index) => (
                    <div key={field.id} className="space-y-4 rounded-md border p-4 relative">
                        <Button
                            type="button"
                            variant="destructive"
                            size="icon"
                            className="absolute top-2 right-2 h-7 w-7"
                            onClick={() => remove(index)}
                            >
                            <Trash2 className="h-4 w-4" />
                        </Button>
                        <FormField
                        control={form.control}
                        name={`quiz.questions.${index}.question_en`}
                        render={({ field }) => (
                            <FormItem>
                            <FormLabel>Question {index + 1}</FormLabel>
                            <FormControl>
                                <Input placeholder="What is the main function of...?" {...field} />
                            </FormControl>
                            <FormMessage />
                            </FormItem>
                        )}
                        />
                        <FormField
                            control={form.control}
                            name={`quiz.questions.${index}.correctAnswerIndex`}
                            render={({ field }) => (
                                <FormItem className="space-y-3">
                                <FormLabel>Options (select the correct answer)</FormLabel>
                                <FormControl>
                                    <RadioGroup
                                    onValueChange={field.onChange}
                                    value={field.value}
                                    className="flex flex-col space-y-1"
                                    >
                                    {[0, 1, 2, 3].map((optionIndex) => (
                                        <FormItem key={optionIndex} className="flex items-center space-x-3 space-y-0">
                                        <FormControl>
                                            <RadioGroupItem value={String(optionIndex)} />
                                        </FormControl>
                                        <FormField
                                            control={form.control}
                                            name={`quiz.questions.${index}.options_en.${optionIndex}`}
                                            render={({ field }) => (
                                                <FormItem className="flex-1">
                                                <FormControl>
                                                    <Input placeholder={`Option ${optionIndex + 1}`} {...field} />
                                                </FormControl>
                                                </FormItem>
                                            )}
                                            />
                                        </FormItem>
                                    ))}
                                    </RadioGroup>
                                </FormControl>
                                <FormMessage />
                                </FormItem>
                            )}
                            />
                    </div>
                    ))}
                    <Button
                    type="button"
                    variant="outline"
                    size="sm"
                    onClick={() =>
                        append({
                        question_en: "",
                        options_en: ["", "", "", ""],
                        correctAnswerIndex: "0",
                        })
                    }
                    >
                    <PlusCircle className="mr-2 h-4 w-4" />
                    Add Question
                    </Button>
                </CardContent>
            </Card>

            <Button type="submit">Create Lesson</Button>
        </form>
        </FormProvider>
        </TabsContent>
    </Tabs>
  );
}
