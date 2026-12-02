# Rencana: Mode "Ceritakan sendiri" menjadi percakapan chat

## 1. Batasan yang dijaga

- Tidak mengubah `src/lib/complaint-engine/`, `src/data/complaint-rules.ts`, skor, `safety_lock`, atau tes lama.
- Tidak mengubah batas, rate limit, perilaku `/api/keluhan`, atau adapter AI.
- Tidak menambah dependency baru.
- Mode "Pilih gejala" (`src/components/forms/conversation-flow.tsx`) tidak diubah.
- Gaya "Kartu Servis Bengkel": `border-ink`, `font-display`, `font-mono`, `shadow-note`, sudut `rounded-[2px]`, tanpa gradien, tanpa emoji berlebihan, tanpa gelembung bulat penuh.
- Tanpa angka harga dan tanpa angka teknis dari ingatan.
- `MIN_SUBMIT_INTERVAL_MS`, `STORY_INPUT_MIN`, `STORY_INPUT_MAX`, dan `AI_CLIENT_TIMEOUT_MS` tetap dipakai.

## 2. Temuan a: apakah mesin bisa menerima jawaban terstruktur?

Tidak. `StoryInput` hanya berisi `{ text: string }`. `analyzeStory` dan `analyzeStoryWithAi` hanya menerima teks, bukan jawaban dingin/panas, indikator, dan sebagainya. Karena itu mesin tidak diubah.

Rencana pemakaian jawaban pendamping:

1. **`analysisText`** = cerita asli (maksimal `STORY_INPUT_MAX`) untuk alur `/api/keluhan` dan fallback `analyzeStory`. Ini menjaga perilaku AI/API yang sekarang.
2. **`safetyText`** = cerita + frasa jawaban pendamping. Jika `detectSafetyWarnings(safetyText)` menyala, AI tidak dipanggil; hasil dibuat dengan `analyzeStory({ text: safetyText })` lokal agar peringatan dan aturan "bengkel saja" tetap berlaku.
3. **`sessionComplaint`** = cerita + frasa jawaban pendamping. Disimpan ke session bersama `CompanionAnswers`.
4. Jawaban pendamping dipakai untuk:
   - session `/hasil`, `/pesan-mekanik`, dan `/checklist` (lewat complaint-engine),
   - ringkasan jawaban di chat,
   - `safetyText` saat ada tanda keselamatan.
5. Untuk kasus non-safety, isi `StoryResult` di chat tetap berasal dari cerita asli. Jawaban pendamping tidak ditambahkan ke teks AI supaya input AI tidak berubah-ubah dan tidak melewati batas 300 karakter. Ini akan dijelaskan juga di UI sebagai ringkasan jawaban.

Catatan penting: `detectSafetyWarnings` saat ini mencakup rem, bensin, bau gosong/kelistrikan, dan bunyi logam bergesek. Belum ada trigger generik "mesin". Safety mesin tetap ditangani complaint-engine di `/hasil`. `safety.ts` tidak diubah.

## 3. Temuan b: penyimpanan sesi dan pemakaiannya

- `src/lib/storage/complaint-session.ts`
  - Key: `ridecare:complaint-session`
  - Versi: `1`
  - Bentuk: `{ motorcycleType, complaint, answers }`
  - Fungsi: `saveComplaintInput`, `loadComplaintInput`, `clearComplaintInput`
- `/hasil` (`ResultView`) memuat session, menjalankan `analyze` dari complaint-engine, lalu menampilkan hasil. Jika kosong, redirect ke `/keluhan`.
- `/pesan-mekanik` memuat session, menjalankan `analyze`, lalu menyusun pesan WhatsApp.
- `/checklist` memuat session, menjalankan `analyze`, lalu menampilkan checklist.
- Mode "Pilih gejala" sudah menyimpan lewat `buildAnalysisInput`.
- Mode "Ceritakan sendiri" sekarang belum menyimpan apa pun.

Rencana: setelah pertanyaan pendamping selesai (dan setelah "Tambah cerita"), panggil:

```ts
saveComplaintInput({
  motorcycleType,
  complaint: sessionComplaint,
  answers: companionAnswers,
});
```

Skema storage tidak diubah. Konsekuensinya, `/hasil` memakai complaint-engine, sedangkan hasil di chat memakai story-engine. Keduanya bisa menampilkan daftar dugaan yang berbeda; ini sudah merupakan arsitektur yang ada.

## 4. Alur chat yang akan dibangun

1. **Pembuka**
   - Gelembung kiri dari "RideCare".
   - Sapaan singkat dan ajakan menceritakan keluhan dengan kata-kata sendiri.
   - Kolom input di bawah, tombol kirim, counter `0/300`.
   - Catatan kecil bahwa jika mode AI aktif, cerita dikirim ke layanan AI pihak ketiga; jika tidak, analisis memakai mesin aturan.

2. **Kirim cerita**
   - Gelembung kanan dari "Kamu".
   - Indikator mengetik singkat.
   - RideCare membalas dan mulai mengajukan pertanyaan pendamping.

3. **Peringatan keselamatan**
   - Setiap pesan pengguna (cerita, jawaban cepat, atau jawaban ketik) dicek dengan `detectSafetyWarnings`.
   - Jika menyala, gelembung peringatan muncul segera.
   - Nada tenang dan tegas: jangan dikendarai dulu, bawa ke bengkel/teknisi, jangan bongkar sendiri.
   - Tidak ada saran bongkar sendiri.

4. **Pertanyaan pendamping**
   - 2 sampai 4 pertanyaan, satu per satu.
   - Tombol jawaban cepat dan jawaban ketik.
   - Pertanyaan yang jawabannya sudah jelas ada di cerita dilewati.
   - Pemilihan deterministik, tanpa AI.
   - Pool utama:
     - jenis motor (hanya jika belum disebut),
     - mesin dingin atau panas,
     - ada lampu indikator,
     - ada suara/asap/bau/kebocoran,
     - mulai kapan,
     - pernah kecelakaan atau banjir.
   - Pool fallback (hanya untuk memenuhi minimal 2 pertanyaan):
     - keluhan hilang setelah mesin dipakai beberapa menit,
     - komponen terkait sudah pernah diganti,
     - keluhan makin parah.

5. **Hasil**
   - RideCare menampilkan hasil sebagai gelembung.
   - Memakai `StoryResult` yang sudah ada.
   - Alur analisis tetap: AI jika tersedia, fallback ke mesin aturan.
   - `notice` dari hasil ditampilkan sebagai pesan sistem kecil, bukan di dalam kartu hasil.
   - Jika ada peringatan keselamatan, peringatan tetap terlihat di hasil.

6. **Aksi setelah hasil**
   - "Buat pesan untuk mekanik" -> `/pesan-mekanik`
   - "Lihat checklist anti getok harga" -> `/checklist`
   - "Tambah cerita" -> input aktif lagi, cerita ditambahkan, hasil diperbarui
   - "Mulai keluhan baru" -> reset chat dan hapus session

7. **Session**
   - Session disimpan sebelum analisis dipanggil.
   - Jika analisis gagal, session tetap ada sehingga `/hasil` dan `/pesan-mekanik` tetap berfungsi.
   - "Tambah cerita" memperbarui session.
   - "Mulai keluhan baru" memanggil `clearComplaintInput()`.

## 5. File yang dibuat atau diubah

### File baru: data dan logika

- `src/data/ui/story-chat-questions.ts`
  - Definisi pertanyaan, teks, opsi jawaban cepat, frasa untuk complaint, patch `CompanionAnswers`, pola skip, dan pertanyaan fallback.
- `src/lib/story-chat/types.ts`
  - Tipe `StoryChatQuestion`, `StoryChatOption`, `StoryChatAnswer`, `StoryChatPhase`, `StoryChatMessage`.
- `src/lib/story-chat/selection.ts`
  - `inferMotorType`
  - `extractStoryAnswers`
  - `isQuestionAnswered`
  - `selectCompanionQuestions` (deterministik, 2-4, skip yang sudah dijawab)
  - `mergeSafetyWarnings`
- `src/lib/story-chat/answers.ts`
  - `parseFreeTextAnswer`
  - `buildAnswer`
  - `buildStorySessionInput`
  - `buildSafetyText`
- `src/lib/story-chat/request-analysis.ts`
  - Ekstraksi alur analisis klien dari form lama:
    - validasi bentuk respons,
    - timeout `AI_CLIENT_TIMEOUT_MS`,
    - safety skip,
    - panggilan `/api/keluhan`,
    - fallback lokal + `SIMPLE_MODE_NOTICE`,
    - penanganan error 400.
  - Tanda tangan yang diusulkan:
    ```ts
    requestStoryAnalysis({ text, safetyText }): Promise<
      | { status: "ok"; result: StoryAnalysisResult }
      | { status: "error"; message: string }
    >
    ```
- `src/lib/story-chat/index.ts`
  - Re-export.

### File baru: komponen presentasional

- `src/components/keluhan/chat-bubble.tsx`
  - `ChatBubble` untuk bot/kamu.
  - `ChatSafetyBubble` untuk peringatan keselamatan.
  - `ChatSystemMessage` untuk notice/error kecil.
- `src/components/keluhan/chat-quick-replies.tsx`
  - `ChatQuickReplies` untuk jawaban cepat.
  - `ChatResultActions` untuk empat aksi setelah hasil.
- `src/components/keluhan/chat-typing-indicator.tsx`
  - Indikator mengetik dengan `role="status"`, animasi yang menghormati `prefers-reduced-motion`.

### File yang diubah

- `src/components/keluhan/story-complaint-form.tsx`
  - Ditulis ulang menjadi orkestrator chat:
    - state mesin fase (`story`, `questions`, `analyzing`, `result`),
    - daftar pesan,
    - safety per pesan,
    - antrean pertanyaan,
    - pemanggilan `requestStoryAnalysis`,
    - penyimpanan session,
    - aksi hasil,
    - fokus dan auto-scroll,
    - composer sticky di atas bottom nav.
- `src/components/keluhan/keluhan-mode.tsx`
  - Hanya mengubah deskripsi tab mode "Ceritakan sendiri" menjadi nuansa ngobrol. Mode "Pilih gejala" tidak disentuh.
- `src/app/keluhan/page.tsx` (opsional, satu baris copy)
  - Menyesuaikan kalimat pengantar agar menyebut "ngobrol singkat dengan RideCare".

### File yang tidak diubah

- `src/components/keluhan/story-result.tsx` tetap dipakai. `notice` dipisahkan sebagai pesan sistem dengan mengirim salinan hasil tanpa `notice`.
- `src/components/forms/conversation-flow.tsx`
- `src/lib/complaint-engine/*`
- `src/data/complaint-rules.ts`
- `src/app/api/keluhan/route.ts`
- `src/lib/story-engine/*`
- `src/lib/storage/complaint-session.ts`
- Semua tes lama.

## 6. Tes baru

- `tests/story-chat/selection.test.ts`
  - Pemilihan pertanyaan deterministik.
  - Pertanyaan yang sudah dijawab cerita dilewati.
  - Jumlah pertanyaan selalu 2-4 (dengan fallback bila perlu).
  - Inferensi jenis motor.
  - Ekstraksi jawaban dari cerita.
- `tests/story-chat/answers.test.ts`
  - Parsing jawaban ketik: dingin/panas, indikator, bunyi/asap/bau/bocor, kecelakaan/banjir.
  - Pembentukan `CompanionAnswers`.
  - Pembentukan `sessionComplaint`.
  - `buildSafetyText` memasukkan frasa jawaban.
- `tests/story-chat/request-analysis.test.ts`
  - Fallback ke mesin aturan saat fetch gagal.
  - Safety skip: fetch tidak dipanggil dan hasil memakai `analyzeStory`.
  - Respons API valid dipakai.
  - Error 400 mengembalikan pesan.
  - Notice tetap ada di fallback.
- `tests/ui/story-chat.test.tsx`
  - Render statis `StoryComplaintForm`: pesan pembuka, input `maxlength="300"`, counter, tombol kirim `min-h-11`, area pesan `aria-live`, composer di atas bottom nav.
  - Render `ChatSafetyBubble`: `role="alert"`, teks "Jangan dikendarai", "bengkel", "Jangan bongkar sendiri", tanpa saran bongkar sendiri.
  - Render `ChatQuickReplies`: tombol minimal 44px dan label jawaban.
  - Render `ChatResultActions`: empat aksi muncul.
- `tests/ui/story-chat-design.test.ts`
  - Memindai file baru dari pola terlarang: `bg-gradient`, `backdrop-blur`, `shadow-lg`, `shadow-xl`, `rounded-2xl`, `rounded-full`, emoji, dan karakter panah teks.
  - Memastikan indikator mengetik memakai `motion-reduce:animate-none`.

## 7. Detail teknis utama

### Pemilihan pertanyaan

- Normalisasi teks cerita.
- `isQuestionAnswered` memakai pola yang konservatif: hanya lewati jika jawaban benar-benar disebut.
- Urutan pool: jenis motor, suhu mesin, tanda lain, lampu indikator, mulai kapan, kecelakaan/banjir.
- Ambil maksimal 4 pertanyaan yang belum dijawab.
- Jika kurang dari 2, tambahkan pertanyaan fallback yang belum dijawab.
- Jika cerita sudah sangat lengkap dan semua fallback juga terjawab, langsung analisis tanpa pertanyaan.
- Tidak ada pengacakan dan tidak ada AI.

### Jawaban cepat dan jawaban ketik

- Jawaban cepat membawa `label`, `phrase`, dan `patch` yang sudah pasti.
- Jawaban ketik diparse dengan regex sederhana:
  - suhu: dingin/panas/dua-duanya,
  - indikator: ada/tidak/tidak tahu,
  - tanda: bunyi, asap, bau, bocor,
  - kecelakaan/banjir: pernah/tidak/tidak tahu,
  - jenis motor: bebek/matik/sport.
- Teks asli jawaban tetap dimasukkan ke `sessionComplaint` agar detail pengguna tidak hilang.

### Session builder

```ts
buildStorySessionInput({
  story,
  answers,
  motorcycleType,
}): StoredComplaintInput
```

- `complaint` = cerita + frasa jawaban, dirapikan tanda baca.
- `answers` = gabungan patch dari jawaban cepat/ketik dan hasil ekstraksi cerita.
- `motorcycleType` = dari jawaban jenis motor atau inferensi cerita.

### Analisis

- `requestStoryAnalysis({ text: story, safetyText })`.
- Jika `safetyText` memicu `detectSafetyWarnings`: langsung `analyzeStory({ text: safetyText })`, tanpa fetch.
- Jika tidak: fetch `/api/keluhan` dengan body `{ text: story }` seperti sekarang.
- Fallback lokal tetap memakai `SIMPLE_MODE_NOTICE`.
- `notice` ditampilkan sebagai `ChatSystemMessage`.

### Aksesibilitas dan mobile

- Area pesan: `role="log"`, `aria-live="polite"`, `aria-busy` saat mengetik.
- Indikator mengetik: `role="status"`, teks "RideCare sedang menulis", animasi pulse dengan `motion-reduce:animate-none`.
- Fokus:
  - setelah balasan pertanyaan: fokus ke input,
  - setelah hasil: fokus ke judul hasil (`tabIndex={-1}`) agar pembaca layar langsung membaca hasil, lalu tombol "Tambah cerita" bisa memfokuskan input.
- Tombol minimal `min-h-11` (44px).
- Composer `sticky` di atas bottom nav: `bottom-[calc(4rem+env(safe-area-inset-bottom))]` di mobile, `sm:bottom-0` di desktop.
- Auto-scroll ke pesan terbaru; hasil di-scroll ke awal hasil, bukan ke bawah hasil.
- Tidak memakai animasi yang tidak perlu.

### Nada bahasa

- "kamu" dan "motormu".
- Kalimat pendek.
- Istilah teknis dijelaskan singkat di kalimat yang sama, misalnya "lampu indikator (lampu tanda di panel)".
- Topik keselamatan: tenang, tegas, tanpa humor.
- Tidak ada angka harga atau angka teknis.

## 8. Risiko dan hal yang perlu diputuskan

1. **Jenis motor untuk session**
   - Session wajib punya `motorcycleType` (`bebek`, `matik`, `sport`), sedangkan mode cerita tidak menanyakannya.
   - Rekomendasi: tambahkan pertanyaan cepat "Motormu jenis apa?" hanya jika belum disebut di cerita. Ini membuat `/hasil` dan `/pesan-mekanik` akurat.
   - Alternatif: inferensi dari cerita lalu default `matik` jika tidak diketahui. Lebih sederhana, tetapi bisa salah untuk motor bebek/sport.

2. **Jawaban pendamping dan hasil inline**
   - Rekomendasi: hasil inline tetap dari cerita asli; jawaban pendamping dipakai untuk session, ringkasan, dan safety.
   - Alternatif: gabungkan frasa jawaban ke teks analisis selama masih di bawah 300 karakter. Ini membuat hasil inline lebih responsif, tetapi input AI berubah dan perilakunya tidak konsisten saat cerita panjang.

3. **Safety "mesin" di chat**
   - `detectSafetyWarnings` belum punya trigger generik "mesin". Yang ada: rem, bensin, bau gosong/listrik, bunyi logam.
   - Rekomendasi: jangan ubah `safety.ts`. Safety mesin tetap muncul di `/hasil` lewat complaint-engine.
   - Alternatif: tambahkan pola mesin atau pakai complaint-engine di chat. Ini butuh keputusan terpisah karena menyentuh aturan keselamatan.

4. **"Tambah cerita"**
   - Rekomendasi: tambahkan teks ke cerita, lalu langsung analisis ulang tanpa mengulang pertanyaan yang sudah dijawab.
   - Alternatif: hitung ulang pertanyaan yang belum terjawab dan ajukan lagi sebelum analisis.

5. **Fokus setelah hasil**
   - Rekomendasi: fokus ke judul hasil, bukan langsung ke input, agar keyboard ponsel tidak menutupi hasil.
   - Alternatif: tetap fokus ke input setelah semua balasan, termasuk hasil.

6. **Hasil chat vs `/hasil`**
   - Hasil chat memakai story-engine (`StoryResult`). `/hasil` memakai complaint-engine dari session.
   - Keduanya bisa berbeda daftar dugaan. Ini konsekuensi arsitektur sekarang.
   - Jika ingin `/hasil` menampilkan hasil story-engine yang sama, perlu perubahan skema storage dan halaman hasil. Itu di luar rencana ini.

7. **Rate limit**
   - Rekomendasi: `MIN_SUBMIT_INTERVAL_MS` dipakai untuk kirim cerita dan jawaban ketik; jawaban cepat tidak dihambat karena berupa pilihan tombol.
   - Alternatif: berlakukan juga ke jawaban cepat, tetapi alurnya jadi terasa lambat.

8. **Tes interaktif**
   - Tanpa jsdom/testing-library, alur interaktif diuji lewat logika murni, render statis, dan fetch yang di-mock.
   - Jika ingin tes klik/ketik penuh di DOM, perlu library tes tambahan. Akan ditanyakan dulu.

## 9. Urutan implementasi dan verifikasi

1. Buat data pertanyaan dan logika murni (`selection`, `answers`, `session`).
2. Buat `request-analysis.ts` dari alur lama.
3. Tambah tes logika dan fallback.
4. Buat komponen presentasional chat.
5. Tulis ulang `story-complaint-form.tsx`.
6. Sesuaikan deskripsi tab di `keluhan-mode.tsx`.
7. Jalankan:
   - `npm run lint`
   - `npm run typecheck`
   - `npm test`
8. Cek manual di lebar 360px:
   - input tidak tertutup bottom nav,
   - keyboard tidak menutup composer,
   - safety muncul untuk rem/bensin/listrik/logam,
   - jawaban cepat dan ketik berfungsi,
   - fallback AI tampil sebagai notice,
   - `/hasil`, `/pesan-mekanik`, `/checklist` membaca session.
