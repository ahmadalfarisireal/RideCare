import type { Tutorial } from "@/types/tutorial";

export const tutorials: Tutorial[] = [
  {
    slug: "cek-tekanan-ban",
    title: "Mengecek tekanan ban",
    motorcycle_types: ["bebek", "matik", "sport"],
    difficulty: "mudah",
    estimated_time: "Sekitar 5–10 menit",
    tools: [
      "Alat ukur tekanan ban (jika tersedia)",
      "Pompa ban manual atau akses ke pompa angin",
      "Lap bersih",
    ],
    safety_warnings: [
      "Lakukan saat motor dalam keadaan stabil di permukaan datar; gunakan standar (penopang motor) tengah/samping dengan aman agar motor tidak mudah goyah.",
      "Periksa ban saat kondisi aman untuk disentuh; hindari memeriksa tepat setelah berkendara jauh jika ban terasa sangat panas.",
      "Gunakan tekanan angin sesuai anjuran pada stiker motor atau buku manual, bukan perkiraan.",
    ],
    steps: [
      "Parkirkan motor di tempat datar dan pastikan posisi motor stabil sebelum mulai.",
      "Cari informasi tekanan angin yang dianjurkan pada stiker di motor atau di buku manual pemilik.",
      "Lepas penutup pentil (katup kecil tempat udara masuk) jika ada, lalu simpan agar tidak hilang.",
      "Jika memiliki alat ukur, tempelkan ke pentil untuk melihat kondisi tekanan saat ini; jika tidak ada alat ukur, periksa tampilan ban dan rencanakan pengecekan di tempat pompa yang memiliki alat ukur.",
      "Tambahkan atau kurangi angin secara bertahap sesuai anjuran pabrikan. Setelah menyesuaikan, periksa kembali.",
      "Pasang kembali penutup pentil dan pastikan tidak ada suara angin keluar dari sekitar pentil.",
    ],
    when_to_stop: [
      "Ban terlihat kempis parah, sobek, benjol, atau ada benda menancap di ban.",
      "Angin terus berkurang dalam waktu singkat atau terdengar/terasa ada kebocoran.",
      "Velg (roda logam tempat ban terpasang) terlihat peyang/retak atau motor terasa tidak stabil saat didorong.",
      "Kamu tidak yakin kondisi ban aman untuk digunakan; bawa ke bengkel atau teknisi kompeten.",
    ],
    related_glossary_ids: ["ban-dan-tekanan-angin"],
    kenapaPerlu:
      "Ban adalah satu-satunya bagian motor yang menyentuh jalan, jadi kondisinya sangat memengaruhi keselamatan. Tekanan angin yang pas membuat motor stabil saat berbelok dan mengerem, bensin lebih hemat, dan ban aus merata. Ban kurang angin terasa berat dan oleng, serta cepat aus di bagian tepinya. Ban yang terlalu keras memperkecil bidang yang menempel di jalan, sehingga cengkeramannya berkurang, terutama di jalan basah. Udara di dalam ban juga berkurang pelan-pelan walaupun tidak bocor, jadi pengecekan perlu dilakukan rutin.",
    kapanDilakukan:
      "Cek secara berkala dan selalu sebelum perjalanan jauh, atau sebelum membonceng dan membawa barang berat karena beban mengubah kebutuhan tekanan. Cek juga kalau motor terasa lebih berat, oleng, atau ban terlihat lebih pipih dari biasanya. Ikuti anjuran jadwal dan angka tekanan di buku manual motormu.",
    sebelumMulai: [
      "Parkir di tempat datar, saat ban masih dingin",
      "Cari angka tekanan anjuran di stiker pada motor atau buku manual",
    ],
    alasanPerLangkah: [
      "Motor yang berdiri miring atau goyah bisa jatuh saat kamu berjongkok di sampingnya. Permukaan datar juga membuat ban terlihat apa adanya, tidak terlihat lebih kempis atau lebih penuh karena posisi motor yang miring.",
      "Setiap motor punya angka tekanan sendiri, dan ban depan bisa berbeda dari ban belakang. Kadang angkanya juga berbeda kalau motor dipakai berboncengan. Jangan memakai angka dari ingatan atau dari motor lain, karena angka yang salah justru membuat motor kurang stabil.",
      "Penutup pentil menjaga debu dan air tidak masuk ke katup. Simpan di tempat yang aman, misalnya di saku, supaya tidak jatuh dan hilang. Pentil yang kotor lama-lama bisa bocor halus.",
      "Alat ukur memberi angka yang pasti, sedangkan menekan ban dengan jempol hanya memberi kesan yang sering keliru. Ban yang tampak biasa saja bisa saja sudah cukup kurang angin. Kalau tidak punya alat ukur, pengecekan di tempat pompa yang punya alat ukur jauh lebih baik daripada menebak.",
      "Tekanan dinaikkan atau diturunkan sedikit demi sedikit karena kelebihan angin lebih sulit disadari daripada kekurangan. Setiap selesai menyesuaikan, ukur lagi untuk memastikan angkanya benar-benar sudah sesuai anjuran. Terlalu keras maupun terlalu lembek sama-sama membuat motor kurang stabil.",
      "Penutup yang terpasang melindungi pentil dari debu. Suara desis di sekitar pentil berarti ada udara yang keluar, dan itu perlu dicek. Selagi memeriksa, lihat juga permukaan ban: cari benda tajam yang menancap, retakan, atau benjolan. Kalau ada, hentikan dan ke bengkel.",
    ],
    tandaBenar:
      "Angka tekanan sesuai anjuran di stiker atau buku manual, tidak ada suara angin keluar dari pentil, dan permukaan ban tidak punya benda menancap, retakan, atau benjolan. Setelah beberapa hari, ban masih terasa sama kerasnya. Kalau angin cepat berkurang, kemungkinan ada kebocoran halus, jadi periksakan ke bengkel.",
  },
  {
    slug: "ganti-oli-mesin",
    title: "Mengganti oli mesin",
    motorcycle_types: ["bebek", "matik", "sport"],
    difficulty: "sedang",
    estimated_time: "Sekitar 20–30 menit",
    tools: [
      "Oli baru sesuai spesifikasi di buku manual motor",
      "Wadah untuk menampung oli bekas",
      "Kunci yang sesuai untuk baut pembuangan oli (jika tertera di manual)",
      "Lap bersih dan corong (jika perlu)",
      "Sarung tangan (disarankan)",
    ],
    safety_warnings: [
      "Pastikan mesin sudah dingin sebelum mulai agar terhindar dari panas mesin dan oli panas.",
      "Parkirkan motor pada permukaan datar dan posisi stabil agar tidak roboh saat dikerjakan.",
      "Tampung oli bekas dengan wadah tertutup dan buang di tempat yang menerima limbah oli; jangan membuang oli ke tanah atau saluran air.",
      "Gunakan jenis dan takaran oli sesuai buku manual atau petunjuk pabrikan, bukan perkiraan.",
      "Ini perawatan rutin, bukan bongkar mesin bagian dalam. Jika muncul ketukan keras, asap putih tebal, mesin kepanasan, atau mesin mati berulang, hentikan dan bawa ke bengkel.",
    ],
    steps: [
      "Siapkan alat dan oli yang sesuai buku manual. Pastikan motor stabil dan mesin dalam keadaan dingin.",
      "Letakkan wadah penampung di bawah area pembuangan oli sesuai petunjuk manual motor.",
      "Buka tutup pengisian oli (jika diperlukan) agar oli lama lebih mudah keluar, mengikuti panduan manual.",
      "Buka baut pembuangan oli dengan hati-hati dan biarkan oli bekas mengalir ke wadah sampai habis. Hindari kontak oli dengan kulit.",
      "Pasang kembali baut pembuangan sesuai panduan manual tanpa memaksakan; jika ragu, hentikan dan minta bantuan bengkel.",
      "Isi oli baru secara bertahap sesuai takaran yang dianjurkan di buku manual/stiker, lalu periksa level oli (ketinggian oli) melalui penanda yang tersedia.",
      "Pasang kembali tutup pengisian, bersihkan sisa oli yang tumpah, dan pastikan tidak ada tetesan sebelum menyalakan mesin sebentar untuk pengecekan. Jika masih menetes, jangan menyalakan mesin dan minta bantuan bengkel.",
    ],
    when_to_stop: [
      "Baut pembuangan terasa macet, dol, atau ulir (garis sekrup pada baut) tidak mau masuk kembali dengan benar.",
      "Terlihat oli merembes/menetes dari baut atau area lain setelah dipasang kembali.",
      "Kamu tidak yakin jenis atau takaran oli yang benar untuk motor; periksa buku manual atau minta bantuan bengkel.",
      "Muncul suara, asap, atau bau tidak biasa setelah mesin dinyalakan; matikan mesin dan bawa ke bengkel.",
    ],
    related_glossary_ids: ["oli-mesin", "servis-rutin"],
    kenapaPerlu:
      "Oli bekerja seperti pelumas dan pendingin sekaligus. Ia membuat bagian logam di dalam mesin tidak saling menggesek langsung, membantu membuang panas, dan membawa kotoran halus supaya tidak menumpuk. Seiring pemakaian, oli menjadi kotor dan kemampuan melumasinya menurun. Kalau tidak diganti, gesekan dan panas di dalam mesin meningkat sehingga mesin lebih cepat aus dan terasa kasar.",
    kapanDilakukan:
      "Ganti sesuai jadwal dan jenis oli di buku manual motormu. Pemakaian yang berat, seperti macet setiap hari, sering membawa beban, atau jalan berdebu, bisa membuat oli lebih cepat menurun kualitasnya, jadi tanyakan ke bengkel apakah jadwalnya perlu disesuaikan. Cek juga level oli secara berkala, karena oli bisa berkurang sebelum jadwal ganti tiba.",
    sebelumMulai: [
      "Oli baru dengan jenis dan takaran sesuai buku manual",
      "Wadah penampung oli bekas yang bisa ditutup",
      "Kunci yang sesuai untuk baut pembuangan",
      "Lap dan sarung tangan",
      "Corong, bila diperlukan",
      "Tempat datar, mesin dingin, dan motor stabil",
      "Rencana membuang oli bekas ke tempat yang menerima limbah oli",
    ],
    alasanPerLangkah: [
      "Jenis dan takaran oli berbeda tiap motor, dan oli yang salah bisa merugikan mesin atau sistem kopling. Mesin yang dingin mencegah luka bakar dari mesin dan oli panas, sedangkan motor yang stabil di tempat datar mencegah roboh dan membuat takaran oli terbaca benar.",
      "Wadah yang tepat dan terbuka lebar menangkap oli supaya tidak tumpah ke tanah atau mengenai komponen lain. Posisi baut pembuangan berbeda-beda tiap motor, jadi ikuti petunjuk buku manual agar tidak salah membuka baut.",
      "Membuka tutup pengisian membuat udara bisa masuk ke dalam mesin, sama seperti melubangi sisi kaleng supaya isinya mengalir lancar. Dengan begitu, oli lama keluar lebih tuntas dan tidak tersisa banyak di dalam.",
      "Oli bekas dibiarkan mengalir sampai benar-benar habis karena ia membawa kotoran halus keluar dari mesin. Jangan buru-buru memasang baut sebelum tetesan berhenti. Hindari kontak dengan kulit karena oli bekas bisa mengiritasi, dan cuci tangan sampai bersih setelahnya.",
      "Baut yang terlalu kencang bisa merusak ulirnya, sedangkan yang terlalu longgar membuat oli merembes. Ulir yang rusak sulit diperbaiki dan bukan pekerjaan ringan, jadi kalau terasa seret atau tidak masuk lurus, hentikan dan minta bantuan bengkel. Ikuti manual, dan jangan memaksa.",
      "Oli diisi sedikit demi sedikit sambil memeriksa levelnya, karena oli yang kurang membuat mesin kurang terlumasi dan oli yang berlebihan bisa membuat mesin kerja lebih berat serta rembes. Penanda level di motormu (misalnya jendela intip atau batang pengukur) menjadi acuan. Ikuti manual soal posisi motor dan perlu menunggu atau tidak sebelum membaca level.",
      "Tumpahan yang dibersihkan mencegah kamu salah mengira ada kebocoran dan mengurangi bau serta risiko terbakar bila terkena bagian panas. Memastikan tidak ada tetesan sebelum mesin dinyalakan menghindarkan mesin bekerja tanpa cukup oli. Menyalakan mesin sebentar membantu oli sampai ke seluruh bagian, tapi kalau masih menetes, jangan dinyalakan.",
    ],
    tandaBenar:
      "Level oli berada pada penanda yang dianjurkan di buku manual, tidak ada tetesan di sekitar baut pembuangan dan tutup pengisian, dan mesin menyala dengan suara normal tanpa lampu peringatan oli (kalau motormu punya). Beberapa hari kemudian, tempat parkir motor tetap bersih dari bekas tetesan. Oli bekas sudah kamu tampung dalam wadah tertutup untuk dibuang ke tempat yang menerima limbah oli.",
  },
  {
    slug: "cek-ganti-busi",
    title: "Mengecek dan mengganti busi",
    motorcycle_types: ["bebek", "matik", "sport"],
    difficulty: "mudah",
    estimated_time: "Sekitar 10–20 menit",
    tools: [
      "Kunci busi yang sesuai motor",
      "Lap bersih",
      "Busi pengganti sesuai spesifikasi buku manual (jika akan mengganti)",
    ],
    safety_warnings: [
      "Matikan mesin dan tunggu sampai mesin benar-benar dingin sebelum menyentuh area busi agar tidak terkena panas.",
      "Pastikan motor stabil dan kunci kontak dalam posisi mati selama pekerjaan.",
      "Gunakan busi dengan spesifikasi yang dianjurkan di buku manual; jangan memaksakan ukuran atau tipe yang tidak sesuai.",
      "Membuka busi adalah pengecekan perawatan, bukan perbaikan bagian dalam mesin. Jika muncul asap putih tebal, ketukan keras, atau mesin mati berulang, hentikan dan bawa ke bengkel.",
    ],
    steps: [
      "Pastikan motor berada di tempat yang aman, mesin mati, dan sudah dingin.",
      "Lepas penutup/cap busi (karet penyambung kabel busi) dengan hati-hati sesuai akses pada motor kamu.",
      "Bersihkan area sekitar busi dengan lap agar kotoran tidak masuk saat busi dibuka.",
      "Gunakan kunci busi untuk membuka busi secara perlahan. Jika terasa sangat keras atau seret, jangan dipaksa.",
      "Amati kondisi busi: jika kotor ringan bersihkan permukaannya dengan lap; jika terlihat rusak atau aus, siapkan pengganti yang sesuai manual.",
      "Pasang busi (lama yang masih baik atau pengganti yang sesuai) dengan tangan terlebih dahulu agar ulir (garis sekrup pada busi) tidak menyilang, lalu kencangkan secukupnya sesuai panduan manual tanpa memaksakan.",
      "Pasang kembali cap busi sampai terasa terhubung dengan baik, lalu coba nyalakan mesin untuk memastikan tidak ada gangguan.",
    ],
    when_to_stop: [
      "Busi atau ulir terasa macet, tidak mau masuk lurus, atau ada tanda ulir rusak.",
      "Cap busi, kabel, atau bagian sekitar terlihat retak, hangus, atau berbau gosong.",
      "Mesin tetap sulit menyala, pincang, atau muncul asap/suara tidak biasa setelah pemasangan.",
      "Kamu ragu spesifikasi busi (jenis dan ukuran yang sesuai motor) yang tepat; cek buku manual atau minta bantuan bengkel/teknisi.",
    ],
    related_glossary_ids: ["busi", "servis-rutin"],
    kenapaPerlu:
      "Busi memercikkan api kecil yang menyalakan campuran bensin dan udara di dalam mesin. Tanpa percikan yang kuat, pembakaran jadi tidak sempurna. Busi yang aus atau kotor membuat motor susah hidup, brebet, tarikan lemah, dan boros bensin. Memeriksa busi juga memberi petunjuk awal tentang kondisi pembakaran di dalam mesin.",
    kapanDilakukan:
      "Cek atau ganti sesuai jadwal di buku manual, dan juga saat motor susah dihidupkan, brebet, atau terasa lebih boros dari biasanya. Kalau busi tertutup bodi dan sulit dijangkau, atau kamu belum pernah membukanya, serahkan ke bengkel supaya ulirnya tidak rusak.",
    sebelumMulai: [
      "Kunci busi yang sesuai ukuran",
      "Busi pengganti sesuai jenis di buku manual (bila perlu)",
      "Lap bersih",
      "Tempat datar, mesin mati dan dingin",
      "Kunci kontak dalam keadaan mati",
    ],
    alasanPerLangkah: [
      "Busi berada di kepala mesin yang bisa sangat panas dan tetap panas lama setelah motor dimatikan, jadi mesin harus benar-benar dingin supaya kamu tidak terbakar. Motor yang stabil dan kunci kontak yang mati mencegah jatuh serta menghindarkan kamu dari sengatan listrik ringan dari sistem pengapian.",
      "Cap busi adalah penyambung listrik dari kabel ke busi. Lepas dengan memegang bagian karetnya, bukan menarik kabelnya, supaya kabel di dalamnya tidak putus. Kalau terasa menempel erat, goyang pelan sambil menarik lurus.",
      "Kotoran dan pasir di sekitar lubang busi bisa jatuh ke ruang bakar saat busi dibuka dan merusak dinding silinder. Membersihkannya dulu dengan lap adalah langkah kecil yang mencegah kerusakan besar.",
      "Ulir di kepala mesin mudah rusak kalau busi dipaksa, padahal memperbaiki ulir bukan perawatan ringan. Gunakan kunci busi yang pas dan putar perlahan. Kalau terasa sangat keras atau seret, berhenti dan serahkan ke bengkel.",
      "Kondisi ujung busi memberi petunjuk keadaan pembakaran. Warna cokelat muda biasanya wajar, sedangkan hitam basah, berjelaga tebal, atau retak sebaiknya disampaikan ke bengkel. Busi yang aus membuat percikan lemah. Pengganti harus sesuai manual karena jenis dan ukuran yang salah bisa tidak pas atau tidak cocok dengan mesinmu.",
      "Memutar busi dengan tangan dulu membuat ulir masuk lurus dan tidak menyilang, karena kalau menyilang ulirnya rusak. Setelah terasa pas, kencangkan secukupnya sesuai manual. Terlalu kencang merusak ulir, sedangkan terlalu longgar membuat panas dan gas bocor sehingga tenaga berkurang.",
      "Cap yang terpasang dengan benar akan terasa klik atau mantap dan tidak goyang. Menyalakan mesin memastikan pemasangannya beres. Kalau mesin tetap sulit hidup atau brebet, jangan diulang terus-menerus karena bensin bisa membanjiri mesin. Bawa ke bengkel.",
    ],
    tandaBenar:
      "Busi terpasang lurus dan rapat dengan ulir tidak menyilang, cap busi terpasang kokoh dan tidak goyang, dan mesin menyala dengan mudah dengan suara halus tanpa asap atau bau yang tidak biasa. Tarikan motor terasa normal dan tidak brebet. Kalau mesin masih sulit hidup atau brebet, jangan diulang terus-menerus. Bawa ke bengkel.",
  },
  {
    slug: "setel-rantai",
    title: "Menyetel rantai",
    motorcycle_types: ["bebek", "sport"],
    difficulty: "sedang",
    estimated_time: "Sekitar 15–25 menit",
    tools: [
      "Kunci yang sesuai untuk pengatur dan pengunci roda (baut penahan posisi roda; lihat buku manual)",
      "Pelumas rantai",
      "Lap bersih",
      "Standar atau penopang agar motor stabil",
    ],
    safety_warnings: [
      "Kerjakan saat mesin mati dan motor diposisikan sangat stabil di permukaan datar agar tidak jatuh.",
      "Jauhkan jari dan pakaian longgar dari rantai serta gir; jangan memutar roda saat ada bagian tubuh dekat rantai.",
      "Setel kekencangan rantai sesuai petunjuk pada stiker atau buku manual motor, bukan perkiraan.",
      "Jangan menyentuh atau melepas komponen rem saat melonggarkan pengunci roda. Posisi rem belakang bisa berubah saat roda digeser; hentikan jika tuas/pedal rem terasa berbeda.",
    ],
    steps: [
      "Parkirkan motor di tempat datar dan pastikan posisinya stabil dengan penopang yang aman.",
      "Periksa kondisi rantai: bersihkan kotoran ringan dengan lap dan beri pelumas rantai secukupnya bila perlu.",
      "Lihat tanda acuan dan petunjuk kekencangan rantai pada motor atau di buku manual.",
      "Longgarkan pengunci roda secukupnya sesuai panduan manual agar posisi roda bisa diatur.",
      "Atur kedua sisi penyetel secara seimbang mengikuti tanda acuan agar roda tetap lurus, lalu sesuaikan kekencangan rantai sesuai manual.",
      "Kencangkan kembali pengunci roda sesuai panduan, pastikan posisi kiri-kanan sejajar, dan periksa kembali putaran roda berjalan bebas tanpa tersangkut. Uji tuas/pedal rem secara perlahan saat motor diam dan pastikan rasanya masih normal sebelum memutar roda lebih jauh.",
    ],
    when_to_stop: [
      "Rantai terlihat sangat kendor, berbunyi keras, berkarat parah, atau ada mata rantai (sambungan pada rantai) kaku/rusak.",
      "Gir (roda gigi penggerak) terlihat aus tajam/bergelombang atau rantai sering lepas dari jalurnya.",
      "Mur/pengunci sulit dikencangkan, tidak rata, atau roda terlihat tidak lurus setelah penyetelan.",
      "Rem terasa keras, blong, seret, atau tuas/pedal berubah setelah penyetelan; hentikan dan bawa ke bengkel.",
      "Kamu tidak yakin kekencangan yang benar; hentikan dan minta pengecekan di bengkel.",
    ],
    related_glossary_ids: ["rantai"],
    kenapaPerlu:
      "Rantai menyalurkan tenaga dari mesin ke roda belakang. Rantai yang terlalu kendor membuat motor menghentak saat gas dibuka dan ditutup, berisik, dan berisiko lepas dari gir. Rantai yang terlalu kencang menarik gir dan bantalan roda terlalu keras, sehingga komponen itu cepat aus dan tenaga terbuang. Kekencangan yang tepat membuat tenaga tersalur halus dan semua komponennya awet.",
    kapanDilakukan:
      "Cek secara berkala sesuai buku manual, dan saat rantai terlihat terlalu kendor atau kencang, berbunyi, atau motor menghentak saat gas dibuka dan ditutup. Rantai juga memanjang pelan-pelan seiring pemakaian, jadi pengecekan tetap perlu walaupun belum ada gejala. Kalau kamu belum pernah menyetel rantai dan merasa tidak yakin, serahkan ke bengkel.",
    sebelumMulai: [
      "Buku manual motor (untuk kekencangan rantai dan cara mengencangkan pengunci roda)",
      "Kunci yang sesuai untuk pengunci roda dan penyetel rantai",
      "Lap bersih dan pelumas rantai",
      "Penopang motor yang stabil di tempat datar",
      "Tempat dengan penerangan cukup, mesin mati",
    ],
    alasanPerLangkah: [
      "Roda belakang akan digeser dan diputar, dan tanganmu berada dekat rantai serta gir yang bisa menjepit jari. Motor yang goyah bisa jatuh dan melukai tanganmu. Mesin yang mati memastikan roda tidak berputar sendiri.",
      "Rantai yang bersih dan terlumasi lebih sedikit bergesekan, dan kondisi sebenarnya (kering, berkarat, kaku) lebih mudah dinilai setelah dibersihkan. Beri pelumas secukupnya, karena yang berlebihan mudah menempel debu dan bisa terlempar. Jaga agar pelumas tidak mengenai ban, cakram, tromol, atau kampas rem belakang, karena rem yang terkena pelumas jadi kurang pakem. Lap sisa yang menempel di sekitar rantai.",
      "Kekencangan rantai berbeda tiap motor, jadi acuannya harus dari tanda pada motor atau buku manual, bukan perkiraan atau rasa di tangan. Rantai yang disetel tanpa acuan mudah menjadi terlalu kencang karena terasa lebih aman, padahal itu merusak gir dan bantalan.",
      "Roda belakang harus bisa bergeser supaya rantai bisa dikencangkan atau dikendurkan. Longgarkan secukupnya sesuai manual, karena pengunci yang terlalu longgar membuat roda bisa bergeser sendiri.",
      "Kedua sisi penyetel diatur seimbang dan diperiksa lewat tanda acuan supaya roda lurus sejajar dengan bodi. Roda yang miring membuat rantai aus tidak merata dan motor bisa terasa tidak stabil atau cenderung menarik ke satu sisi.",
      "Pengunci roda menahan roda pada motor, jadi harus dikencangkan sesuai panduan manual dan tidak boleh longgar karena itu berbahaya. Memeriksa roda berputar bebas memastikan tidak ada yang menahan. Menguji rem perlahan saat motor diam memastikan penyetelan tidak mengubah kerja rem belakang, karena posisinya bisa ikut berubah saat roda digeser.",
    ],
    tandaBenar:
      "Kekencangan rantai sesuai anjuran di buku manual, kedua sisi penyetel sejajar dengan tanda acuan, roda lurus dan berputar bebas tanpa tersangkut, dan tuas atau pedal rem terasa seperti biasa. Saat dijalankan pelan, motor tidak menghentak dan tidak ada bunyi rantai yang aneh. Kalau salah satu tidak terpenuhi atau kamu ragu, jangan kendarai motor dan bawa ke bengkel.",
  },
  {
    slug: "cek-kampas-rem",
    title: "Mengecek kampas rem",
    motorcycle_types: ["bebek", "matik", "sport"],
    difficulty: "mudah",
    estimated_time: "Sekitar 5–10 menit",
    tools: [
      "Senter atau lampu penerangan",
      "Lap bersih",
    ],
    safety_warnings: [
      "Ini hanya pengecekan visual/pengamatan dari luar; jangan melepas komponen rem apa pun.",
      "Pastikan motor stabil dan mesin mati saat mengamati area rem agar aman.",
      "Rem adalah bagian penting untuk keselamatan; jika ada keraguan, segera periksakan ke bengkel atau teknisi.",
      "Cakram adalah piringan rem yang terlihat; tromol adalah drum rem yang tertutup. Dalam tutorial ini keduanya hanya diamati dari luar.",
    ],
    steps: [
      "Parkirkan motor di tempat datar dengan posisi stabil dan mesin dalam keadaan mati.",
      "Gunakan senter untuk melihat bagian kampas rem dari celah yang tersedia tanpa membuka atau melepas komponen.",
      "Perhatikan ketebalan lapisan kampas dan kondisi permukaan yang terlihat: apakah tampak sangat menipis, tidak rata, atau ada kotoran menempel.",
      "Periksa area sekitar secara visual (tanpa menyentuh bagian dalam): lihat apakah ada tanda cairan, kotoran berlebihan, atau keausan yang tidak wajar.",
      "Uji tuas/pedal rem secara perlahan saat motor diam untuk merasakan apakah masih bekerja seperti biasa, tanpa memaksakan berkendara jika terasa tidak aman.",
    ],
    when_to_stop: [
      "Kampas terlihat sangat tipis, habis, atau permukaan rem tampak tidak rata/berkerak berat.",
      "Tuas/pedal rem terasa terlalu dalam, sangat keras, blong (tidak ada tenaga rem saat ditekan), atau tidak kembali normal.",
      "Terlihat cairan di sekitar rem, muncul bau menyengat, atau ada suara gesekan logam saat rem digunakan.",
      "Ada keraguan apa pun tentang kondisi rem; jangan kendarai motor dan bawa ke bengkel/teknisi kompeten.",
    ],
    related_glossary_ids: ["kampas-rem"],
    kenapaPerlu:
      "Rem adalah bagian yang paling menentukan keselamatanmu. Saat rem ditekan, kampas dijepitkan ke cakram atau tromol dan bagian itu terkikis sedikit demi sedikit. Kampas habis pelan-pelan tanpa terasa, lalu baru terasa saat daya berhentinya sudah berkurang jauh. Kalau kampas habis total, logam bisa menggesek logam dan merusak cakram atau tromol yang biayanya jauh lebih mahal. Melihat kampas secara berkala memberi peringatan dini.",
    kapanDilakukan:
      "Cek secara berkala dan sebelum perjalanan jauh. Cek juga saat rem berbunyi, terasa berbeda, atau jarak berhentinya terasa lebih panjang. Pemakaian di jalan menurun, macet, atau sering membawa beban membuat kampas lebih cepat habis. Ikuti anjuran jadwal di buku manual motormu.",
    sebelumMulai: [
      "Senter",
      "Lap bersih",
      "Tempat datar dengan penerangan cukup",
      "Mesin mati dan motor stabil",
    ],
    alasanPerLangkah: [
      "Motor yang goyah bisa jatuh saat kamu membungkuk dan tanganmu dekat roda. Mesin yang mati menghindarkanmu dari bagian yang bergerak, dan cakram yang baru dipakai bisa sangat panas, jadi biarkan dingin dulu.",
      "Kampas ada di area yang gelap dan tersembunyi. Senter membuat ketebalannya terlihat tanpa membongkar apa pun, karena membongkar rem bukan untuk dikerjakan sendiri. Lihat dari celah yang tersedia saja.",
      "Kampas menipis pelan-pelan. Lapisan yang sangat tipis atau permukaan yang tidak rata adalah tanda ia hampir habis. Permukaan yang kotor atau berkerak bisa membuat rem berbunyi atau kurang pakem. Kalau kamu ragu soal ketebalannya, anggap perlu dicek bengkel.",
      "Cairan atau kotoran berlebihan di sekitar rem bisa menandakan kebocoran minyak rem atau oli yang mengenai kampas. Keduanya membuat rem kurang pakem dan berbahaya, jadi jangan disentuh atau dilap sendiri, cukup dicatat dan dilaporkan.",
      "Rasa tuas atau pedal memberi petunjuk tentang kondisi sistem rem yang tidak terlihat dari luar. Terlalu dalam, terlalu keras, atau empuk berarti ada yang perlu dicek bengkel. Lakukan perlahan saat motor diam, dan jangan berkendara kalau rasanya tidak aman.",
    ],
    tandaBenar:
      "Kampas terlihat masih memiliki lapisan yang jelas, permukaannya rata, tidak ada cairan atau kotoran berlebihan di sekitarnya, dan tuas atau pedal terasa seperti biasa saat ditekan perlahan. Tidak ada bunyi gesekan logam saat rem dipakai. Kalau ragu soal ketebalan kampas atau rasa rem, anggap perlu dicek bengkel sebelum berkendara.",
  },
  {
    slug: "cek-aki-terminal",
    title: "Mengecek aki dan terminal",
    motorcycle_types: ["bebek", "matik", "sport"],
    difficulty: "mudah",
    estimated_time: "Sekitar 5–10 menit",
    tools: [
      "Senter atau lampu penerangan",
      "Lap kering bersih",
    ],
    safety_warnings: [
      "Ini hanya pengecekan visual/pengamatan; jangan melepas komponen, kabel, atau terminal aki.",
      "Pastikan kunci kontak mati dan motor stabil. Jauhkan percikan api, rokok, atau sumber panas dari area aki.",
      "Hindari menyentuh bagian logam terminal secara langsung; jika ada kerusakan atau kebocoran, minta bantuan bengkel.",
    ],
    steps: [
      "Matikan motor dan letakkan di tempat yang terang serta stabil.",
      "Lihat area aki dari luar (sesuai akses yang aman pada motor) tanpa membuka atau melepas bagian apa pun.",
      "Amati kondisi yang terlihat: apakah terminal (titik sambungan kabel aki) tampak berkarat/putih kehijauan, kabel terlihat longgar, atau ada kotoran di sekitar aki.",
      "Perhatikan apakah ada tanda fisik tidak normal pada aki yang terlihat dari luar, seperti retak, basah/lembap, atau bentuk tidak wajar.",
      "Jika hanya ada debu ringan di bagian luar yang mudah dijangkau, bersihkan dengan lap kering tanpa menyentuh atau menekan terminal/kabel. Catat temuan untuk disampaikan ke mekanik bila perlu.",
    ],
    when_to_stop: [
      "Terlihat kerak tebal, kabel mengelupas, terminal berubah warna parah, atau ada tanda meleleh/hangus.",
      "Ada bau menyengat, asap, suara mendesis, cairan, atau aki tampak membengkak/retak.",
      "Motor sulit dinyalakan berulang kali atau lampu sangat redup disertai tanda tidak normal di area aki.",
      "Kamu ragu dengan kondisi kelistrikan; hentikan pemeriksaan sendiri dan bawa ke bengkel/teknisi.",
    ],
    related_glossary_ids: ["aki", "sistem-charging"],
    kenapaPerlu:
      "Aki menyimpan listrik untuk menyalakan starter, lampu, dan klakson. Aki yang bermasalah sering terlihat dari luar sebelum motor benar-benar susah dihidupkan. Terminal yang berkarat atau kabel yang longgar adalah penyebab umum starter lemah dan lampu redup, dan keduanya mudah dikenali dengan mata. Karat itu seperti sumbatan kecil yang menghalangi listrik mengalir, walaupun akinya sendiri masih berisi.",
    kapanDilakukan:
      "Cek secara berkala, dan lebih sering kalau starter mulai terasa lemah, lampu meredup, atau klakson melemah. Cek juga kalau motor jarang dipakai, karena aki bisa melemah sendiri saat dibiarkan lama. Ikuti anjuran perawatan di buku manual motormu.",
    sebelumMulai: [
      "Senter",
      "Lap kering",
      "Kunci kontak dalam keadaan mati",
      "Jauhkan rokok, api, dan percikan dari motor",
    ],
    alasanPerLangkah: [
      "Penerangan yang cukup membantu melihat karat yang halus, apalagi aki biasanya ada di tempat yang gelap dan tertutup bodi. Motor yang mati dan stabil mengurangi risiko percikan listrik atau motor jatuh. Jauhkan rokok dan api karena aki bisa menghasilkan gas yang mudah terbakar.",
      "Aki menyimpan listrik yang besar dan berisi bahan kimia yang berbahaya bagi kulit dan mata. Melihat dari luar sudah cukup untuk menemukan tanda awal tanpa risiko. Jangan membuka penutup atau melepas bagian apa pun.",
      "Karat berwarna putih atau kehijauan di terminal membuat arus listrik sulit lewat, sehingga starter bisa terasa lemah walaupun aki sebenarnya masih berisi. Kabel yang longgar membuat gejalanya datang dan pergi, misalnya motor kadang hidup dan kadang tidak. Cukup diamati, jangan digoyang atau dilepas.",
      "Aki yang retak, basah, atau membengkak menandakan kerusakan di dalamnya dan bisa berbahaya karena cairan aki bersifat korosif. Kondisi seperti itu perlu ditangani bengkel, dan jangan disentuh dengan tangan kosong.",
      "Lap kering aman untuk debu ringan di bagian luar. Menyentuh atau menekan terminal bisa menggeser sambungan dan membuat masalah baru. Catatan temuanmu (misalnya karat di terminal mana, kapan starter terasa lemah) membantu mekanik mempersempit penyebab tanpa menebak.",
    ],
    tandaBenar:
      "Terminal terlihat bersih tanpa serbuk putih atau kehijauan, kabel terpasang rapat dan tidak terkelupas, dan bodi aki tidak retak, basah, atau menggembung. Debu ringan di bagian luar itu wajar. Kalau ada kerak, kabel longgar, atau tanda kerusakan lain, catat dan bawa ke bengkel. Jangan dibersihkan atau dilepas sendiri.",
  },
  {
    slug: "bersihkan-filter-udara",
    title: "Membersihkan filter udara",
    motorcycle_types: ["bebek", "matik", "sport"],
    difficulty: "mudah",
    estimated_time: "Sekitar 10–20 menit",
    tools: [
      "Obeng atau alat pembuka yang sesuai (lihat buku manual)",
      "Lap bersih atau kuas halus",
      "Kuas halus atau lap kering; udara bertekanan sangat rendah hanya jika buku manual mengizinkan",
    ],
    safety_warnings: [
      "Lakukan saat mesin mati dan dingin, di tempat yang cukup terang dan berventilasi baik.",
      "Ikuti petunjuk buku manual untuk letak dan cara membuka rumah filter; jangan memaksa bagian yang terasa keras.",
      "Jaga agar debu atau benda asing tidak masuk ke saluran udara saat filter dilepas sementara.",
    ],
    steps: [
      "Parkirkan motor stabil, matikan mesin, dan pastikan kondisi sudah dingin.",
      "Temukan lokasi kotak filter udara dengan melihat buku manual motor.",
      "Buka penutup rumah filter (kotak tempat filter) dengan alat yang sesuai secara perlahan, dan simpan pengikat/baut kecil di tempat aman.",
      "Keluarkan elemen filter (bagian kertas/kain penyaring) dengan hati-hati, lalu amati kondisinya (berdebu, kotor, sobek, atau rusak).",
      "Bersihkan debu kering secara lembut menggunakan lap/kuas atau tiupan udara bertekanan sangat rendah sesuai petunjuk buku manual. Jangan pakai bensin, cairan pembersih keras, atau kompresor bertekanan tinggi kecuali manual mengizinkan.",
      "Jika filter terlihat rusak atau terlalu kotor, gunakan pengganti yang sesuai buku manual. Jika ragu membersihkannya, jangan dipaksa; siapkan pengganti sesuai manual. Pasang kembali filter dan penutup rumahnya dengan benar.",
    ],
    when_to_stop: [
      "Filter sobek, rapuh, basah oleh oli/bahan bakar, atau tidak bisa dibersihkan dengan aman.",
      "Pengikat/penutup rumah filter rusak, hilang, atau tidak bisa terpasang rapat kembali.",
      "Terlihat kotoran berat masuk ke saluran udara atau ada bagian yang pecah di dalam rumah filter.",
      "Filter masih kotor atau rusak setelah dibersihkan; jangan memaksakan memasangnya kembali, minta bantuan bengkel.",
      "Setelah dipasang kembali motor sulit hidup, brebet berat, atau berperilaku tidak biasa; periksakan ke bengkel.",
    ],
    related_glossary_ids: ["filter-udara", "karburator", "throttle-body"],
    kenapaPerlu:
      "Filter udara menahan debu dan kotoran sebelum udara masuk ke mesin. Mesin butuh banyak udara bersih untuk membakar bensin. Filter yang kotor membuat mesin sulit bernapas, sehingga tarikan terasa berat, tenaga turun, dan bensin boros, seperti kamu bernapas lewat kain tebal. Filter yang rusak atau sobek membiarkan debu masuk dan menggerus bagian dalam mesin.",
    kapanDilakukan:
      "Periksa sesuai jadwal di buku manual, dan lebih sering kalau kamu sering berkendara di jalan berdebu atau macet. Cek juga saat tarikan terasa berat, suara mesin berubah, atau motor terasa lebih boros. Jenis filter (kertas atau busa) menentukan cara perawatannya, jadi ikuti buku manual.",
    sebelumMulai: [
      "Buku manual motor (letak rumah filter dan jenis filter)",
      "Alat yang sesuai untuk membuka penutup rumah filter",
      "Lap bersih dan kuas halus",
      "Wadah kecil untuk menyimpan baut",
      "Filter pengganti sesuai manual (bila perlu)",
      "Tempat terang dan berventilasi baik, mesin mati dan dingin",
    ],
    alasanPerLangkah: [
      "Mesin yang panas bisa membakar tanganmu, dan mesin yang menyala menyedot udara lewat saluran yang sedang terbuka sehingga debu bisa langsung masuk. Mesin mati dan dingin mencegah keduanya, dan motor yang stabil mencegah jatuh. Tempat yang terang membantu kamu melihat debu halus.",
      "Letak dan cara membuka rumah filter berbeda tiap motor, ada yang di bawah jok, ada yang di samping. Buku manual mencegahmu memaksa bagian yang salah dan merusak klip atau selangnya.",
      "Penutup yang dibuka perlahan tidak merusak klip atau karetnya. Baut kecil yang disimpan di wadah tidak hilang dan tidak jatuh ke saluran udara. Ingat urutan atau posisi bautnya supaya mudah dipasang kembali.",
      "Mengeluarkan filter dengan hati-hati mencegah debu jatuh ke saluran yang menuju mesin. Kondisinya (berdebu, sobek, rusak, basah oleh oli) menentukan apakah cukup dibersihkan atau harus diganti. Jangan menepuk keras-keras di dekat lubang saluran.",
      "Debu kering paling aman dibersihkan dengan lembut. Bensin dan cairan keras bisa merusak bahan filter dan berbahaya karena mudah terbakar. Tekanan udara yang tinggi bisa merobek serat penyaring, dan filter yang robek meloloskan debu ke mesin walaupun kelihatannya bersih.",
      "Filter yang rusak tidak lagi menyaring dengan baik, jadi pengganti sesuai manual lebih aman daripada memaksakan yang lama. Penutup yang tidak rapat meloloskan debu lewat celahnya, jadi pastikan filter duduk pada posisinya dan semua klip atau baut terpasang. Kalau kamu ragu cara membersihkan jenis filtermu, pasang pengganti yang sesuai manual.",
    ],
    tandaBenar:
      "Filter bersih dari debu tebal, tidak sobek atau rapuh, dan terpasang rapat bersama penutup rumahnya tanpa ada baut yang tertinggal. Setelah dipasang, mesin menyala seperti biasa dan tarikan terasa normal. Kalau motor jadi sulit hidup atau brebet berat, periksakan ke bengkel.",
  },
  {
    slug: "cek-lampu-kelistrikan-dasar",
    title: "Mengecek lampu dan kelistrikan dasar",
    motorcycle_types: ["bebek", "matik", "sport"],
    difficulty: "mudah",
    estimated_time: "Sekitar 10–15 menit",
    tools: [
      "Tempat yang aman untuk mencoba fungsi lampu",
      "Buku manual motor (untuk letak lampu dan posisi sekring yang terlihat dari luar)",
    ],
    safety_warnings: [
      "Ini hanya pengecekan visual dan fungsi dari luar; jangan melepas komponen, jangan membuka kelistrikan utama, dan jangan menyentuh bagian bertegangan tinggi.",
      "Sekring (pengaman listrik yang putus jika arus berlebih) hanya dilihat dari luar; jangan dicabut, diganti, atau disentuh.",
      "Lakukan di tempat aman; jika perlu menyalakan motor, pastikan area berventilasi dan motor stabil.",
      "Jika tercium bau gosong, terlihat asap, kabel panas/meleleh, atau percikan, hentikan dan jangan gunakan motor.",
    ],
    steps: [
      "Parkirkan motor di tempat aman dan stabil. Siapkan catatan sederhana untuk fungsi yang akan diperiksa.",
      "Nyalakan kunci kontak (sakelar utama motor; dan mesin bila diperlukan) untuk mencoba lampu utama, lampu senja, lampu sein, lampu rem, dan klakson secara bergantian.",
      "Amati apakah ada lampu yang mati, redup, berkedip tidak normal, atau indikator (lampu peringatan di panel) yang menyala tidak seperti biasanya.",
      "Lakukan pengamatan visual dari luar pada area yang mudah terlihat: cari kabel yang kendur/terkelupas terlihat, sambungan longgar, atau tanda hangus tanpa menyentuhnya. Jika buku manual menunjukkan posisi sekring yang terlihat, amati dari luar saja; jangan melepas penutup atau konektornya.",
      "Matikan kembali motor/kontak setelah selesai dan sampaikan temuan secara spesifik jika perlu ke bengkel/teknisi.",
    ],
    when_to_stop: [
      "Tercium bau gosong, terlihat asap, kabel panas/meleleh, atau ada percikan api.",
      "Sekring sering bermasalah berulang, lampu padam total, atau ada tanda hangus pada komponen kelistrikan.",
      "Motor mati mendadak, sulit dinyalakan, atau indikator menunjukkan tanda gangguan yang tidak kamu pahami.",
      "Ada keraguan terkait keselamatan kelistrikan; segera bawa ke bengkel atau teknisi kompeten.",
    ],
    related_glossary_ids: ["aki", "sistem-charging", "sensor"],
    kenapaPerlu:
      "Lampu utama, lampu rem, sein, dan klakson menentukan apakah kamu terlihat dan terdengar oleh pengendara lain, terutama di malam hari dan saat hujan. Masalah kelistrikan juga sering terlihat lebih dulu lewat lampu yang redup atau berkedip, sebelum motor benar-benar mogok. Mengeceknya sederhana dan tidak butuh alat.",
    kapanDilakukan:
      "Cek secara berkala dan sebelum perjalanan jauh, terutama sebelum berkendara malam hari. Cek juga kalau lampu terlihat redup, starter terasa lemah, atau aki terasa cepat habis. Lampu rem dan sein sulit kamu lihat sendiri saat berkendara, jadi sengaja dicoba saat motor berhenti.",
    sebelumMulai: [
      "Buku manual motor (letak sekring yang terlihat, bila ada)",
      "Catatan sederhana atau ponsel untuk mencatat temuan",
      "Senter kecil (bila perlu)",
      "Tempat yang aman dan stabil dengan penerangan cukup",
    ],
    alasanPerLangkah: [
      "Motor yang stabil mencegah jatuh saat kamu berpindah-pindah di sekitarnya. Catatan sederhana membantumu tidak lupa fungsi mana yang sudah dicoba dan membantu menjelaskan temuan ke mekanik nanti. Tempat yang agak teduh membuat lampu yang redup lebih mudah terlihat.",
      "Mencoba lampu satu per satu memudahkan menemukan yang mati. Lampu rem dan sein penting supaya pengendara lain tahu gerakanmu, dan lampu rem dicoba dengan menekan tuas atau pedal rem. Minta bantuan orang lain untuk melihat lampu belakang kalau perlu. Kalau mesin perlu dinyalakan, lakukan di tempat berventilasi baik.",
      "Lampu yang redup atau berkedip sering menjadi tanda awal masalah di aki, pengisian, atau sambungan, sebelum lampunya padam sama sekali. Indikator yang menyala tidak seperti biasa juga petunjuk. Perhatikan apakah lampu makin redup saat starter ditekan.",
      "Kabel terkelupas, sambungan longgar, atau jejak hangus bisa menandakan masalah listrik yang berbahaya, tetapi bagian dalam kelistrikan tidak boleh disentuh atau dibuka sendiri. Sekring cukup dilihat dari luar, karena mencabut atau mengganti tanpa tahu penyebabnya bisa menutupi masalah atau menimbulkan risiko.",
      "Kunci kontak dimatikan setelah selesai supaya aki tidak terkuras. Temuan yang spesifik (lampu mana, kapan, seperti apa) membantu mekanik mencari sumbernya tanpa menebak. Misalnya, bilang \"sein kanan belakang mati\" lebih berguna daripada \"lampunya rusak\".",
    ],
    tandaBenar:
      "Semua lampu (utama, senja, sein, rem) dan klakson berfungsi, terang, dan tidak berkedip. Indikator panel menampilkan tampilan yang wajar, dan tidak ada kabel terkelupas, sambungan longgar, atau tanda hangus yang terlihat dari luar. Kalau ada yang tidak normal, catat dan sampaikan ke bengkel. Jangan memperbaikinya sendiri.",
  },
  {
    slug: "cek-kebocoran-oli-bahan-bakar",
    title: "Mengenali kebocoran oli atau bahan bakar",
    motorcycle_types: ["bebek", "matik", "sport"],
    difficulty: "mudah",
    estimated_time: "Sekitar 5–10 menit",
    tools: [
      "Senter atau lampu penerangan",
      "Kertas/alas bersih untuk melihat tetesan (opsional)",
      "Lap untuk membersihkan area luar secara aman (tanpa menyentuh sumber bocor)",
    ],
    safety_warnings: [
      "Ini hanya pengecekan visual/pengamatan; jangan melepas komponen dan jangan menyentuh sistem bahan bakar.",
      "Jauhkan api, percikan, dan rokok dari motor. Jika tercium bau bahan bakar kuat, jangan menyalakan mesin.",
      "Lakukan saat mesin mati dan cukup dingin. Kebocoran bahan bakar atau oli bisa berbahaya; utamakan keselamatan.",
    ],
    steps: [
      "Parkirkan motor di tempat terang, datar, dan berventilasi baik dengan mesin mati.",
      "Lihat area bawah dan sekitar motor: periksa apakah ada noda basah, tetesan baru, atau bau oli/bahan bakar.",
      "Gunakan senter untuk mengamati dari luar (tanpa membongkar) area sekitar mesin, selang yang terlihat, sambungan, dan bagian bawah tangki/sekitarnya.",
      "Catat lokasi perkiraan, warna/bau cairan, dan kapan terlihat (misalnya saat motor diam atau setelah digunakan) untuk informasi ke mekanik.",
      "Kalau tercium bau bensin, jangan dilap dan jangan nyalakan mesin, lalu bawa ke bengkel. Kalau yang basah jelas oli dan tidak berbau bensin, lap area luar yang jauh dari sumber bocor, lalu amati kembali tanpa menyalakan mesin untuk melihat apakah ada rembesan baru.",
    ],
    when_to_stop: [
      "Tercium bau bahan bakar kuat, terlihat tetesan bahan bakar, atau ada cairan yang terus menetes.",
      "Terlihat oli menetes deras, level oli turun cepat, atau ada cipratan di area panas mesin.",
      "Muncul asap, permukaan sangat panas, atau ada tanda selang/kabel dekat sumber bocor yang rusak.",
      "Setiap dugaan kebocoran bahan bakar atau kebocoran yang tidak jelas sumbernya: jangan kendarai motor dan segera ke bengkel/teknisi.",
    ],
    related_glossary_ids: ["oli-mesin"],
    kenapaPerlu:
      "Kebocoran oli dan bensin sering mulai dari tetesan kecil yang diabaikan. Oli yang terus menetes bisa membuat mesin kekurangan pelumas dan rusak, dan bensin yang bocor berisiko terbakar. Menemukannya lebih awal membuat perbaikannya lebih ringan dan lebih murah.",
    kapanDilakukan:
      "Lihat saat kamu menemukan noda di tempat parkir, mencium bau oli atau bensin, atau merasa level oli cepat turun. Bisa juga dijadikan kebiasaan singkat sebelum perjalanan jauh. Kalau kamu parkir di tempat yang sama, bekas tetesan mudah terlihat dari alas yang bersih.",
    sebelumMulai: [
      "Senter",
      "Lap bersih",
      "Tempat terang dan berventilasi baik",
      "Mesin mati dan sudah dingin",
      "Jauhkan api, rokok, dan percikan",
    ],
    alasanPerLangkah: [
      "Tempat yang terang membuat noda dan tetesan terlihat. Ventilasi yang baik mengurangi uap bensin yang terhirup dan risiko menyala. Mesin yang mati dan dingin menghindarkanmu dari bagian yang panas, dan jauhkan api atau rokok sebelum mulai memeriksa.",
      "Kebocoran sering meninggalkan jejak lebih dulu berupa noda basah atau tetesan di tanah, sebelum terlihat jelas pada motor. Alas kertas bersih di bawah motor membantu melihat tetesan baru, dan bau juga petunjuk penting.",
      "Area sekitar mesin, selang, dan sambungan itu gelap. Senter membuat rembesan kecil terlihat dari luar, sementara membongkar bagian bensin berbahaya. Cukup lihat, jangan menyentuh atau menarik selang.",
      "Lokasi, warna, bau, dan waktu munculnya membantu mekanik menebak sumbernya, apakah oli, bensin, atau cairan lain, dan mencegah pembongkaran yang tidak perlu. Oli biasanya cokelat sampai hitam dan licin, sedangkan bensin berbau tajam dan cepat menguap.",
      "Area yang bersih membuat rembesan baru terlihat jelas, jadi kamu tahu apakah masih bocor atau hanya noda lama. Lakukan ini hanya kalau yang basah jelas oli dan tidak tercium bau bensin. Kalau tercium bau bensin, jangan dilap dan jangan nyalakan mesin, karena uap bensin mudah terbakar dan kain yang basah bensin ikut berisiko. Jauhkan dari api dan percikan, lalu bawa ke bengkel.",
    ],
    tandaBenar:
      "Tidak ada noda basah baru, tetesan, atau bau bensin dan oli yang menyengat. Kalau tadi kamu melap noda oli, area itu tetap kering saat dilihat lagi, dan alas di bawah motor bersih. Kalau ada yang basah atau berbau bensin, jangan nyalakan mesin dan baca bagian \"Berhenti dan ke bengkel kalau\".",
  },
];

export function getAllTutorials(): Tutorial[] {
  return tutorials;
}

export function getTutorialBySlug(slug: string): Tutorial | undefined {
  return tutorials.find((tutorial) => tutorial.slug === slug);
}

export const TUTORIAL_SLUGS = tutorials.map((tutorial) => tutorial.slug);
