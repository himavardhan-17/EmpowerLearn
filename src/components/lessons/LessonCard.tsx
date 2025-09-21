import Image from 'next/image';
import Link from 'next/link';
import type { Lesson } from '@/lib/data';
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Sparkles, ArrowRight } from 'lucide-react';
import { useAuth } from '@/context/AuthContext';


interface LessonCardProps {
  lesson: Lesson;
  onSummaryClick?: () => void;
}

export function LessonCard({ lesson, onSummaryClick }: LessonCardProps) {
  const { currentUser } = useAuth();
  const isStudent = currentUser?.role === 'student' || currentUser?.role === 'parent';

  return (
    <Card className="flex flex-col overflow-hidden h-full transition-all hover:shadow-lg hover:-translate-y-1">
      <CardHeader className="p-0">
        <div className="relative h-48 w-full">
          <Image
            src={lesson.imageUrl}
            alt={lesson.title}
            fill
            className="object-cover"
            data-ai-hint={lesson.imageHint}
          />
        </div>
      </CardHeader>
      <CardContent className="p-4 flex-grow">
        <CardTitle className="font-headline text-lg mb-2">{lesson.title}</CardTitle>
        <CardDescription>{lesson.description}</CardDescription>
      </CardContent>
      <CardFooter className="p-4 pt-0 flex justify-between items-center">
         <Link href={`/lessons/${lesson.slug}`} passHref>
            <Button>
                Start Lesson <ArrowRight className="ml-2 h-4 w-4" />
            </Button>
         </Link>
        {isStudent && onSummaryClick && (
          <Button variant="ghost" size="icon" onClick={onSummaryClick} aria-label="Get AI Summary">
            <Sparkles className="h-5 w-5 text-primary" />
          </Button>
        )}
      </CardFooter>
    </Card>
  );
}
