import Link from "next/link";

import { Badge } from "@/components/ui/badge";
import {
  DIFFICULTY_LABELS,
  MOTOR_TYPE_LABELS,
  type Tutorial,
} from "@/types/tutorial";

const difficultyVariant = {
  mudah: "success",
  sedang: "warning",
  sulit: "danger",
} as const;

export function TutorialCard({ tutorial }: { tutorial: Tutorial }) {
  return (
    <Link
      href={`/tutorial/${tutorial.slug}`}
      className="block rounded-[2px] border-2 border-ink border-t-8 border-t-accent bg-surface shadow-note transition hover:-translate-y-1 motion-reduce:transform-none hover:bg-surface-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-background"
    >
      <div className="flex items-start justify-between gap-3 border-b-2 border-dashed border-ink p-3">
        <h3 className="font-display text-2xl font-bold leading-snug text-ink">
          {tutorial.title}
        </h3>
        <Badge
          variant={difficultyVariant[tutorial.difficulty]}
          className="-rotate-2"
        >
          {DIFFICULTY_LABELS[tutorial.difficulty]}
        </Badge>
      </div>
      <div className="space-y-3 p-3">
        <p className="font-mono text-[11px] uppercase tracking-[0.06em] text-muted">
          Perkiraan waktu: {tutorial.estimated_time}
        </p>
        <div className="flex flex-wrap gap-2">
          {tutorial.motorcycle_types.map((type) => (
            <Badge key={type} variant="outline">
              {MOTOR_TYPE_LABELS[type]}
            </Badge>
          ))}
        </div>
      </div>
    </Link>
  );
}
