import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";

import { getAllTutorials, getTutorialBySlug } from "@/data/tutorials";
import { TutorialDetail } from "@/components/tutorial/tutorial-detail";
import { ArrowLeftIcon } from "@/components/ui/icons";

type PageProps = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return getAllTutorials().map((tutorial) => ({ slug: tutorial.slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const tutorial = getTutorialBySlug(slug);
  return {
    title: tutorial ? tutorial.title : "Detail tutorial",
  };
}

export default async function TutorialDetailPage({ params }: PageProps) {
  const { slug } = await params;
  const tutorial = getTutorialBySlug(slug);

  if (!tutorial) {
    notFound();
  }

  return (
    <div className="page-shell mx-auto w-full max-w-2xl px-4 py-6 sm:px-6 sm:py-8">
      <div className="mb-6 border-b-2 border-ink pb-2">
        <Link
          href="/tutorial"
          className="inline-flex min-h-11 items-center gap-2 font-mono text-[11px] font-semibold uppercase tracking-[0.08em] text-muted hover:text-ink focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
        >
          <ArrowLeftIcon className="size-4" />
          Kembali ke daftar tutorial
        </Link>
      </div>
      <TutorialDetail key={tutorial.slug} tutorial={tutorial} />
    </div>
  );
}
