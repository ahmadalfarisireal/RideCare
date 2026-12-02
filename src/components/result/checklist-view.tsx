import { CheckIcon } from "@/components/ui/icons";

export function ChecklistView({ items }: { items: string[] }) {
  return (
    <div className="space-y-4">
      <div className="border-2 border-ink bg-surface">
        <h2 className="border-b-2 border-ink px-4 py-3 font-display text-lg font-bold text-ink">
          Checklist sebelum ke bengkel
        </h2>
        <div className="p-4">
          <ul className="space-y-3">
            {items.map((item, index) => (
              <li key={index} className="flex gap-3 text-sm leading-relaxed text-foreground">
                <span className="mt-0.5 flex size-5 shrink-0 items-center justify-center rounded-[2px] border-2 border-ink bg-surface-2 text-accent-text">
                  <CheckIcon className="size-3.5" />
                </span>
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
      <p className="border-l-4 border-line pl-3 text-sm text-muted">
        Catatan: minta estimasi biaya jasa dan sparepart dari mekanik secara tertulis
        sebelum pekerjaan dimulai. RideCare tidak menampilkan perkiraan harga.
      </p>
    </div>
  );
}
