"use client";

import Image from "next/image";
import {
  useEffect,
  useId,
  useRef,
  useState,
  useSyncExternalStore,
  type KeyboardEvent,
  type MouseEvent,
} from "react";
import { createPortal } from "react-dom";

import { getGlossaryImage } from "@/data/glossary-images";
import {
  focusGlossaryImageTrigger,
  glossaryImageKeyAction,
} from "@/lib/glossary/image-dialog";
import { cn } from "@/lib/utils";
import type { GlossaryTerm } from "@/types/glossary";

const noopSubscribe = () => () => {};
const clientSnapshot = () => true;
const serverSnapshot = () => false;

export function GlossaryImage({
  term,
  className,
}: {
  term: GlossaryTerm;
  className?: string;
}) {
  const image = getGlossaryImage(term.id);
  const [open, setOpen] = useState(false);
  // Portal hanya setelah hidrasi; tanpa setState di effect.
  const mounted = useSyncExternalStore(noopSubscribe, clientSnapshot, serverSnapshot);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const dialogRef = useRef<HTMLDialogElement>(null);
  const dialogId = useId();
  const titleId = useId();

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (open && !dialog.open) dialog.showModal();
    if (!open && dialog.open) dialog.close();
  }, [open, mounted]);

  // Entri tanpa gambar: tidak merender <img>, ruang kosong, atau ikon rusak.
  if (!image) return null;

  const alt = image.imageAlt ?? `Ilustrasi ${term.term}`;

  const handleOpen = () => setOpen(true);

  const handleTriggerClick = (event: MouseEvent<HTMLButtonElement>) => {
    // Jangan sampai klik pada gambar mengubah status <details> induk di daftar kamus.
    event.preventDefault();
    event.stopPropagation();
    handleOpen();
  };

  const handleTriggerKeyDown = (event: KeyboardEvent<HTMLButtonElement>) => {
    if (glossaryImageKeyAction(event.key) !== "open") return;
    event.preventDefault();
    event.stopPropagation();
    handleOpen();
  };

  const handleDialogKeyDown = (event: KeyboardEvent<HTMLDialogElement>) => {
    if (glossaryImageKeyAction(event.key) !== "close") return;
    event.preventDefault();
    event.stopPropagation();
    dialogRef.current?.close();
  };

  const handleClose = () => {
    setOpen(false);
    focusGlossaryImageTrigger(triggerRef.current);
  };

  return (
    <>
      <button
        type="button"
        ref={triggerRef}
        onClick={handleTriggerClick}
        onKeyDown={handleTriggerKeyDown}
        aria-label={`Perbesar ilustrasi ${term.term}`}
        aria-haspopup="dialog"
        aria-expanded={open}
        aria-controls={mounted ? dialogId : undefined}
        className={cn(
          "block w-full rounded-[2px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-background",
          className,
        )}
      >
        <span className="relative block aspect-[7/2] w-full overflow-hidden rounded-[2px] border-2 border-ink bg-white">
          <Image
            src={image.src}
            alt={alt}
            fill
            sizes="(max-width: 640px) 92vw, 640px"
            className="object-contain p-1"
            loading="lazy"
          />
        </span>
      </button>

      {mounted &&
        createPortal(
          <dialog
            id={dialogId}
            ref={dialogRef}
            aria-labelledby={titleId}
            onKeyDown={handleDialogKeyDown}
            onClose={handleClose}
            className="w-[min(92vw,36rem)] max-w-none rounded-[2px] border-2 border-ink bg-surface p-3 text-foreground shadow-note-lg backdrop:bg-black/60 motion-safe:animate-[rise_180ms_ease-out] motion-reduce:animate-none"
          >
            <div className="space-y-3">
              <div className="relative aspect-[7/2] w-full overflow-hidden rounded-[2px] border-2 border-ink bg-white">
                <Image
                  src={image.src}
                  alt={alt}
                  fill
                  sizes="(max-width: 640px) 92vw, 36rem"
                  className="object-contain p-1"
                  loading="lazy"
                />
              </div>
              <div className="flex items-center justify-between gap-3">
                <p id={titleId} className="min-w-0 text-sm font-semibold text-foreground">
                  {term.term}
                </p>
                <button
                  type="button"
                  onClick={() => dialogRef.current?.close()}
                  className="inline-flex min-h-11 shrink-0 items-center rounded-[2px] border-2 border-ink bg-accent px-4 font-mono text-[11px] font-semibold uppercase tracking-[0.08em] text-accent-ink transition-colors hover:bg-accent-strong focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-surface"
                >
                  Tutup
                </button>
              </div>
            </div>
          </dialog>,
          document.body,
        )}
    </>
  );
}
