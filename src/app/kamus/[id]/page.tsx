import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";

import { GlossaryDetail } from "@/components/glossary/glossary-detail";
import { ArrowLeftIcon } from "@/components/ui/icons";
import { glossaryTerms } from "@/data/glossary";

type PageProps = {
  params: Promise<{ id: string }>;
};

export function generateStaticParams() {
  return glossaryTerms.map((term) => ({ id: term.id }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { id } = await params;
  const term = glossaryTerms.find((item) => item.id === id);
  return {
    title: term ? term.term : "Istilah kamus",
  };
}

export default async function GlossaryDetailPage({ params }: PageProps) {
  const { id } = await params;
  const term = glossaryTerms.find((item) => item.id === id);

  if (!term) {
    notFound();
  }

  return (
    <div className="page-shell mx-auto w-full max-w-2xl px-4 py-6 sm:px-6 sm:py-8">
      <div className="mb-6 border-b-2 border-ink pb-2">
        <Link
          href="/kamus"
          className="inline-flex min-h-11 items-center gap-2 font-mono text-[11px] font-semibold uppercase tracking-[0.08em] text-muted hover:text-ink focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
        >
          <ArrowLeftIcon className="size-4" />
          Kembali ke kamus
        </Link>
      </div>
      <GlossaryDetail term={term} />
    </div>
  );
}
