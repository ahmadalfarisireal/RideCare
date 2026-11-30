import { GlossaryImage } from "@/components/glossary/glossary-image";
import { GlossaryTermDetails } from "@/components/glossary/glossary-term-details";
import { Badge } from "@/components/ui/badge";
import { glossaryTerms } from "@/data/glossary";
import {
  GLOSSARY_CATEGORY_LABELS,
  GLOSSARY_DIY_LABELS,
  type GlossaryTerm,
} from "@/types/glossary";

export function GlossaryDetail({ term }: { term: GlossaryTerm }) {
  const relatedTerms = (term.related ?? [])
    .map((id) => glossaryTerms.find((item) => item.id === id))
    .filter((item): item is GlossaryTerm => item !== undefined);

  return (
    <article className="space-y-5">
      <GlossaryImage term={term} />

      <div className="space-y-2">
        <div className="flex flex-wrap gap-2">
          <Badge variant="outline">
            {term.categoryLabel ?? GLOSSARY_CATEGORY_LABELS[term.category]}
          </Badge>
          {term.diy ? (
            <Badge variant="default">
              Boleh dicek sendiri: {GLOSSARY_DIY_LABELS[term.diy]}
            </Badge>
          ) : null}
        </div>
        <h1 className="text-2xl font-bold text-foreground sm:text-3xl">{term.term}</h1>
        <p className="text-sm leading-relaxed text-muted">{term.short ?? term.definition}</p>
      </div>

      <div className="space-y-4 rounded-xl border border-border bg-surface p-4 sm:p-5">
        <GlossaryTermDetails
          term={term}
          relatedTerms={relatedTerms}
          relatedBasePath="/kamus"
        />
      </div>
    </article>
  );
}
