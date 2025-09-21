
"use client";

import { useState } from "react";
import { generateStoryFromImage } from "@/ai/flows/generate-story-from-image";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Sparkles, Loader2, Image as ImageIcon } from "lucide-react";
import { Skeleton } from "../ui/skeleton";
import Image from "next/image";

export function StoryGenerator() {
  const [imageFile, setImageFile] = useState<File | null>(null);
  const [imageBase64, setImageBase64] = useState<string | null>(null);
  const [story, setStory] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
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

  const handleGenerateStory = async () => {
    if (!imageBase64) {
      setError("Please upload an image first.");
      return;
    }

    setIsLoading(true);
    setError(null);
    setStory("");

    try {
      const result = await generateStoryFromImage({ image: imageBase64 });
      setStory(result.story);
    } catch (e) {
      console.error(e);
      setError("Failed to generate the story. The AI might be feeling a bit uninspired. Please try another image.");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="space-y-6">
        <div className="flex flex-col items-center gap-4">
            <div className="w-full max-w-sm">
                <label htmlFor="image-upload" className="block text-sm font-medium text-gray-700 mb-2">Upload an Image</label>
                <div className="mt-1 flex justify-center px-6 pt-5 pb-6 border-2 border-gray-300 border-dashed rounded-md">
                    <div className="space-y-1 text-center">
                        {imageBase64 ? (
                             <Image src={imageBase64} alt="Uploaded preview" width={200} height={200} className="mx-auto h-24 w-auto rounded-md" />
                        ) : (
                             <ImageIcon className="mx-auto h-12 w-12 text-gray-400" />
                        )}
                        <div className="flex text-sm text-gray-600">
                            <label htmlFor="image-upload" className="relative cursor-pointer bg-white rounded-md font-medium text-primary hover:text-primary-foreground focus-within:outline-none">
                                <span>Upload a file</span>
                                <input id="image-upload" name="image-upload" type="file" className="sr-only" onChange={handleFileChange} accept="image/*" />
                            </label>
                            <p className="pl-1">or drag and drop</p>
                        </div>
                        <p className="text-xs text-gray-500">PNG, JPG, GIF up to 10MB</p>
                    </div>
                </div>
            </div>
            <Button onClick={handleGenerateStory} disabled={isLoading || !imageBase64}>
            {isLoading ? (
                <Loader2 className="mr-2 h-4 w-4 animate-spin" />
            ) : (
                <Sparkles className="mr-2 h-4 w-4" />
            )}
            Write a Story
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

      {story && !isLoading && (
        <Card className="bg-primary/10 border-primary/20">
          <CardHeader>
            <CardTitle className="font-headline text-xl flex items-center gap-2">
              <Sparkles className="text-primary"/>
              The AI's Tale
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className="whitespace-pre-wrap">{story}</p>
          </CardContent>
        </Card>
      )}
    </div>
  );
}

