/**
 * Pemetaan tunggal antara id entri kamus dan file gambar di public/images/kamus.
 * Nama file sengaja tidak dijadikan id otomatis: beberapa file tidak identik
 * dengan id entri (misalnya "ban" -> "ban-dan-tekanan-angin").
 */
export interface GlossaryImageInfo {
  /** Nama file .webp di public/images/kamus, tanpa ekstensi. */
  file: string;
  /** Opsional. Bila kosong, alt dibuat dari nama istilah: "Ilustrasi <nama istilah>". */
  imageAlt?: string;
}

export const GLOSSARY_IMAGES: Record<string, GlossaryImageInfo> = {
  busi: { file: "busi" },
  aki: { file: "aki" },
  "oli-mesin": { file: "oli-mesin" },
  "filter-udara": { file: "filter-udara" },
  rantai: { file: "rantai" },
  "kampas-rem": { file: "kampas-rem" },
  karburator: { file: "karburator" },
  injector: { file: "injector" },
  "throttle-body": { file: "throttle-body" },
  cvt: { file: "cvt" },
  "sistem-charging": { file: "sistem-charging" },
  sensor: { file: "sensor" },
  knalpot: { file: "knalpot" },
  "ban-dan-tekanan-angin": { file: "ban" },
  overhaul: { file: "overhaul" },
  "v-belt": { file: "v-belt" },
  roller: { file: "roller" },
  "rumah-roller": { file: "rumah-roller" },
  "puli-primer": { file: "puli-primer" },
  "puli-sekunder": { file: "puli-sekunder" },
  "kampas-ganda": { file: "kampas-ganda" },
  "mangkok-kopling": { file: "mangkok-kopling" },
  "pegas-cvt": { file: "pegas-cvt" },
  "oli-gardan": { file: "oli-gardan" },
  "dinamo-starter": { file: "dinamo-starter" },
  "shock-absorber": { file: "shock-absorber" },
  "minyak-rem": { file: "minyak-rem" },
  "pompa-bensin": { file: "pompa-bensin" },
};

export interface ResolvedGlossaryImage extends GlossaryImageInfo {
  src: string;
}

/** Mengembalikan null bila entri kamus tidak punya gambar. */
export function getGlossaryImage(termId: string): ResolvedGlossaryImage | null {
  if (!Object.prototype.hasOwnProperty.call(GLOSSARY_IMAGES, termId)) {
    return null;
  }

  const info = GLOSSARY_IMAGES[termId];
  return { ...info, src: `/images/kamus/${info.file}.webp` };
}
