"use client";

import { MAX_FREE_TEXT_LENGTH } from "@/lib/complaint-engine";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";

interface FreeTextStepProps {
  value: string;
  onChange: (value: string) => void;
  onContinue: () => void;
  onSkip: () => void;
  onDirectSubmit: () => void;
}

export function FreeTextStep({
  value,
  onChange,
  onContinue,
  onSkip,
  onDirectSubmit,
}: FreeTextStepProps) {
  const characterCount = Array.from(value).length;
  const canSubmitDirect = Array.from(value.trim()).length >= 10;

  return (
    <div className="space-y-4">
      <div className="space-y-2">
        <label htmlFor="free-text-complaint" className="block text-sm font-medium text-foreground">
          Ceritakan dengan kata-katamu sendiri
        </label>
        <Textarea
          id="free-text-complaint"
          value={value}
          onChange={(event) => onChange(event.target.value)}
          maxLength={MAX_FREE_TEXT_LENGTH}
          rows={5}
          placeholder="Contoh: motor brebet saat digas, lampu redup, rem berbunyi."
        />
        <p className="text-sm text-muted">
          {characterCount}/{MAX_FREE_TEXT_LENGTH}
        </p>
        <p id="free-text-complaint-help" className="text-sm text-muted">
          Hanya tersimpan di browser-mu, tidak dikirim ke mana pun. Jangan tulis nomor telepon atau plat
          nomor.
        </p>
      </div>

      <div className="grid gap-3 sm:grid-cols-2">
        <Button type="button" onClick={onContinue} className="w-full">
          Lanjut pilih gejala
        </Button>
        <Button type="button" variant="secondary" onClick={onSkip} className="w-full">
          Lewati
        </Button>
        <Button
          type="button"
          onClick={onDirectSubmit}
          disabled={!canSubmitDirect}
          className="w-full sm:col-span-2"
        >
          Lihat hasil dari ceritaku
        </Button>
      </div>
    </div>
  );
}
