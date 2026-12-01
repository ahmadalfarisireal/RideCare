import { CopyButton } from "@/components/ui/copy-button";
import { ArrowRightIcon } from "@/components/ui/icons";

export function WhatsAppPanel({
  message,
  link,
}: {
  message: string;
  link: string;
}) {
  return (
    <>
      <section className="border-2 border-ink bg-surface">
        <div className="flex flex-row items-start justify-between gap-3 border-b-2 border-ink p-4">
          <div>
            <h2 className="font-display text-xl font-bold text-ink">Pesan untuk mekanik</h2>
            <p className="mt-1 text-sm text-muted">
              Salin atau bagikan. Pilih kontak bengkelmu sendiri di WhatsApp.
            </p>
          </div>
          <CopyButton text={message} label="Salin pesan ke mekanik" />
        </div>
        <div className="space-y-4 p-4">
          <pre className="max-h-64 overflow-auto whitespace-pre-wrap rounded-[2px] border-2 border-border bg-surface-2 p-4 font-mono text-sm leading-relaxed text-foreground">
            {message}
          </pre>
          <a
            href={link}
            target="_blank"
            rel="noreferrer"
            className="inline-flex min-h-12 w-full items-center justify-center gap-2 border-2 border-ink bg-accent px-5 font-display text-base font-bold uppercase tracking-[0.04em] text-accent-ink shadow-note transition-colors hover:bg-accent-strong focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-surface"
          >
            Buka WhatsApp
            <ArrowRightIcon className="size-4" />
          </a>
          <p className="border-l-4 border-line pl-3 text-xs leading-relaxed text-muted">
            RideCare tidak menampilkan perkiraan harga. Biaya jasa dan sparepart ditanyakan ke
            mekanik sebelum pekerjaan dimulai.
          </p>
        </div>
      </section>
      <div className="fixed inset-x-0 bottom-16 z-30 flex justify-center px-4 sm:hidden">
        <CopyButton
          text={message}
          label="Salin pesan ke mekanik"
          className="w-full max-w-md"
        />
      </div>
    </>
  );
}
