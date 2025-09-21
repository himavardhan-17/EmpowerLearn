
import { AppLayout } from '@/components/layout/AppLayout';
import { LessonView } from '@/components/lessons/LessonView';
import { lessons } from '@/lib/data';
import { notFound } from 'next/navigation';
import type { Metadata } from 'next';

type Props = {
  params: { slug: string };
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const lesson = lessons.find((l) => l.slug === params.slug);

  if (!lesson) {
    return {
      title: 'Lesson Not Found',
    };
  }

  return {
    title: `${lesson.title} | EmpowerLearn`,
    description: lesson.description,
  };
}

export default function SingleLessonPage({ params }: Props) {
  const { slug } = params;
  const lesson = lessons.find((l) => l.slug === slug);

  if (!lesson) {
    notFound();
  }

  return (
    <AppLayout>
      <LessonView lesson={lesson} />
    </AppLayout>
  );
}

export async function generateStaticParams() {
  return lessons.map((lesson) => ({
    slug: lesson.slug,
  }));
}
