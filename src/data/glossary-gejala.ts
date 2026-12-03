import type { GlossaryTerm } from "@/types/glossary";

/**
 * Gejala dan istilah bengkel yang umum diucapkan pemilik motor.
 * Sengaja dipisah dari komponen (componentTerms) supaya tidak ikut dipakai
 * sebagai kandidat penyebab oleh analisis keluhan dan AI.
 */
export const glossarySymptomTerms: GlossaryTerm[] = [
  {
    id: "ngelitik",
    term: "Ngelitik",
    definition:
      "Bunyi logam halus berulang seperti “tik-tik-tik” dari dalam mesin, biasanya muncul saat gas ditarik atau saat menanjak. Di bengkel juga disebut detonasi atau knocking.",
    category: "gejala_dan_istilah",
    related_components: ["Busi", "Piston", "Ruang bakar"],
    categoryLabel: "Suara",
    short: "Bunyi tik-tik halus dari mesin saat digas, tanda pembakaran tidak terjadi pada waktunya.",
    analogy:
      "Seperti petasan kecil yang meletup di waktu yang salah di dalam mesin. Seharusnya api menyebar halus dari busi, bukan meledak sendiri-sendiri.",
    how: "Pembakaran yang sehat dimulai dari percikan busi lalu menyebar pelan dan rata. Kalau sebagian campuran menyala sendiri lebih dulu karena terlalu panas atau tekanannya terlalu tinggi, terjadi hentakan kecil yang terdengar sebagai bunyi tik-tik. Penyebab yang umum: bensin yang tidak sesuai anjuran, kerak di ruang bakar, busi yang tidak sesuai, mesin terlalu panas, atau campuran bensin yang terlalu sedikit.",
    signs: [
      "Bunyi tik-tik halus saat gas ditarik atau di tanjakan",
      "Bunyi hilang atau mengecil saat gas dilepas",
      "Tenaga terasa turun dan mesin cepat panas",
      "Lebih sering terdengar setelah memakai bensin yang berbeda dari biasanya",
    ],
    ignored:
      "Hentakan kecil yang terus berulang bisa merusak piston, klep, dan bagian dalam mesin lainnya, sehingga perbaikannya jadi mahal.",
    diy: "hati",
    diyWhy:
      "Kamu boleh memeriksa apakah bensin yang dipakai sesuai anjuran di buku manual dan level oli masih cukup. Mencari penyebabnya di dalam mesin, seperti kerak atau setelan, harus di bengkel.",
    ask: [
      "Penyebabnya bensin, busi, kerak di ruang bakar, atau suhu mesin?",
      "Busi dan setelan pengapian saya sudah sesuai anjuran?",
      "Kalau ruang bakar perlu dibersihkan, apa buktinya kotor?",
    ],
    related: ["busi", "oli-mesin", "tune-up"],
  },
  {
    id: "gredek",
    term: "Gredek",
    definition:
      "Istilah bengkel untuk bunyi kasar berderak atau bergemuruh, atau getaran kasar, yang terasa dari motor saat mulai jalan atau saat digas. Artinya bisa berbeda antar bengkel, jadi tanyakan sumber bunyinya.",
    category: "gejala_dan_istilah",
    related_components: ["CVT", "Laher", "Gir"],
    categoryLabel: "Suara",
    short: "Bunyi atau getaran kasar saat motor berjalan, sering dikaitkan dengan komponen CVT atau bantalan yang aus.",
    analogy:
      "Seperti kerikil di dalam kaleng yang digoyang. Ada bagian yang sudah longgar atau aus sehingga saling berbenturan.",
    how: "Pada motor matik, gredek sering berasal dari CVT, misalnya kampas ganda, mangkok kopling, atau roller yang aus atau kotor. Pada motor lain, sumbernya bisa bantalan (laher), gir, atau rantai yang kering dan aus. Karena sumbernya banyak, bunyinya perlu dilacak dulu sebelum mengganti komponen.",
    signs: [
      "Bunyi berderak atau bergemuruh saat mulai jalan atau saat gas ditarik",
      "Getaran kasar terasa di pijakan kaki atau bodi",
      "Bunyi berubah mengikuti putaran mesin atau laju motor",
    ],
    ignored:
      "Komponen yang aus makin cepat rusak dan bisa menyeret komponen lain, sehingga biayanya bisa membesar.",
    diy: "bengkel",
    diyWhy:
      "Sumbernya ada di dalam bodi dan mesin, jadi harus dilacak dengan membuka penutup yang tepat. Kamu cukup mencatat kapan bunyinya muncul.",
    ask: [
      "Gredek ini berasal dari CVT, bantalan, atau bagian lain? Apa buktinya?",
      "Komponen mana yang aus dan perlu diganti? Boleh saya lihat?",
      "Kalau satu komponen diganti, perlu sepasang atau sekalian dicek yang lain?",
    ],
    related: ["cvt", "kampas-ganda", "mangkok-kopling", "roller", "laher"],
  },
  {
    id: "jedug",
    term: "Jedug",
    definition:
      "Bunyi atau hentakan “jedug” yang terasa saat melewati lubang, atau saat gas ditarik dan dilepas.",
    category: "gejala_dan_istilah",
    related_components: ["Shock absorber", "Rantai", "Karet dudukan"],
    categoryLabel: "Suara",
    short: "Bunyi benturan atau hentakan dari kaki-kaki atau penggerak, saat lewat lubang atau saat gas dibuka-tutup.",
    analogy:
      "Seperti pintu yang engselnya longgar: setiap bergerak terdengar bunyi benturan karena ada bagian yang tidak lagi menahan dengan rapat.",
    how: "Kalau muncul saat melewati lubang, sumbernya sering di shock absorber yang lemah atau bagian kaki-kaki yang longgar. Kalau muncul saat gas dibuka lalu ditutup, sumbernya bisa rantai yang terlalu kendor atau bagian penggerak yang sudah longgar.",
    signs: [
      "Bunyi benturan saat melewati lubang atau jalan bergelombang",
      "Hentakan saat gas ditarik lalu dilepas",
      "Motor terasa memantul lebih lama setelah melewati lubang",
    ],
    ignored:
      "Bagian yang longgar menjadi makin longgar, kendali motor kurang stabil, dan komponen lain ikut cepat aus.",
    diy: "hati",
    diyWhy:
      "Kamu boleh melihat apakah ada rembesan oli di tabung shock dan apakah rantai terlihat terlalu kendor. Menyetel atau mengganti bagian kaki-kaki sebaiknya di bengkel.",
    ask: [
      "Jedug ini dari shock, kaki-kaki, atau rantai dan gir?",
      "Ada bagian yang aus atau longgar yang bisa ditunjukkan?",
    ],
    related: ["shock-absorber", "rantai", "oli-gardan"],
  },
  {
    id: "nggerung",
    term: "Nggerung",
    definition:
      "Suara menderu rendah, berdengung, atau menggeram yang terus ada dan berubah mengikuti kecepatan roda.",
    category: "gejala_dan_istilah",
    related_components: ["Laher roda", "Gir", "Gardan"],
    categoryLabel: "Suara",
    short: "Dengung menderu yang makin keras seiring laju motor, sering terkait bantalan roda atau penggerak.",
    analogy:
      "Seperti roda koper yang bantalannya sudah aus: makin cepat diputar, makin keras dengungnya.",
    how: "Karena bunyinya mengikuti kecepatan roda dan bukan putaran mesin, sumbernya biasanya bagian yang ikut berputar bersama roda: bantalan roda (laher), gir, atau gardan yang kekurangan oli pada motor matik. Bantalan yang aus kehilangan kehalusan putarannya sehingga menimbulkan dengung.",
    signs: [
      "Dengung makin keras saat laju naik",
      "Bunyi tetap ada walau gas dilepas dan motor masih meluncur",
      "Getaran halus terasa di setang atau pijakan kaki",
    ],
    ignored:
      "Bantalan yang terus dipaksa bisa makin longgar dan membuat roda goyang. Itu berbahaya saat laju tinggi.",
    diy: "bengkel",
    diyWhy:
      "Memastikan sumbernya perlu mengangkat dan memeriksa roda dengan benar. Kamu cukup mencatat pada laju berapa bunyinya muncul dan apakah masih ada saat gas dilepas.",
    ask: [
      "Dengung ini dari bantalan roda, gir, atau gardan?",
      "Bantalan di roda depan atau belakang yang aus?",
      "Apakah ada tanda roda sudah goyang?",
    ],
    related: ["laher", "oli-gardan", "rantai"],
  },
  {
    id: "berdecit",
    term: "Berdecit",
    definition:
      "Bunyi mencicit bernada tinggi yang bisa muncul saat rem ditekan, saat mulai jalan pada motor matik, atau dari rantai yang kering.",
    category: "gejala_dan_istilah",
    related_components: ["Kampas rem", "V-belt", "Rantai"],
    categoryLabel: "Suara",
    short: "Bunyi mencicit tinggi dari rem, sabuk CVT, atau rantai yang kering.",
    analogy:
      "Seperti sepatu karet yang menggesek lantai licin. Dua permukaan yang saling menggesek tanpa halus akan berbunyi nyaring.",
    how: "Pada rem, bunyi bisa karena kampas kotor, mengeras, atau sudah tipis. Pada motor matik, V-belt yang aus atau licin bisa mencicit saat mulai jalan atau saat gas ditarik. Pada rantai, bunyi biasanya tanda kurang pelumas. Sumbernya perlu dibedakan dulu karena penanganannya berbeda.",
    signs: [
      "Mencicit saat tuas atau pedal rem ditekan",
      "Mencicit saat mulai jalan atau menanjak pada motor matik",
      "Mencicit terus saat roda berputar, terutama kalau rantai tampak kering",
    ],
    ignored:
      "Kalau dari rem, kampas bisa habis tanpa kamu sadari dan daya pengeremannya menurun. Kalau dari sabuk atau rantai, komponennya makin cepat aus.",
    diy: "hati",
    diyWhy:
      "Kamu boleh melihat apakah rantai kering dan memberinya pelumas sesuai buku manual. Kalau bunyi muncul dari rem atau sabuk CVT, serahkan ke bengkel dan jangan memberi pelumas di area rem.",
    ask: [
      "Bunyinya dari rem, V-belt, atau rantai?",
      "Kampas rem saya masih setebal apa? Boleh saya lihat?",
    ],
    related: ["kampas-rem", "v-belt", "rantai"],
  },
  {
    id: "setang-bergetar",
    term: "Setang bergetar",
    definition:
      "Getaran yang terasa di setang atau pijakan kaki saat motor berjalan, terutama pada laju tertentu.",
    category: "gejala_dan_istilah",
    related_components: ["Ban", "Velg", "Laher roda"],
    categoryLabel: "Getaran",
    short: "Getaran di setang atau pijakan saat berjalan, sering terkait ban, roda, atau kaki-kaki.",
    analogy:
      "Seperti mesin cuci yang pakaiannya menumpuk di satu sisi: bagian yang berputar tidak seimbang, jadi seluruhnya ikut bergetar.",
    how: "Roda yang berputar harus seimbang dan lurus. Getaran bisa muncul karena tekanan ban tidak tepat, ban aus tidak merata, velg peyang, roda perlu balancing, atau ada bagian kaki-kaki yang longgar. Pada laju tertentu getarannya sering terasa paling jelas.",
    signs: [
      "Setang bergetar pada laju tertentu, lalu mereda",
      "Getaran terasa di pijakan kaki atau jok",
      "Ban aus tidak merata atau ada benjolan",
    ],
    ignored:
      "Ban dan bantalan makin cepat aus, dan kendali motor jadi kurang stabil, terutama saat laju tinggi.",
    diy: "hati",
    diyWhy:
      "Kamu boleh mengecek tekanan angin dan melihat apakah ada benjolan atau keausan tidak merata di ban. Balancing, pengecekan velg, dan kaki-kaki dikerjakan di bengkel.",
    ask: [
      "Getaran ini karena roda perlu balancing, velg peyang, atau kaki-kaki?",
      "Ban saya aus merata atau tidak?",
    ],
    related: ["ban-dan-tekanan-angin", "balancing", "peyang", "shock-absorber"],
  },
  {
    id: "oblak",
    term: "Oblak",
    definition:
      "Istilah bengkel untuk bagian yang longgar dan bisa bergerak lebih dari seharusnya, misalnya setang, roda, atau lengan ayun, sering disertai bunyi “klotak”.",
    category: "gejala_dan_istilah",
    related_components: ["Laher", "Baut", "Lengan ayun"],
    categoryLabel: "Kaki-kaki",
    short: "Bagian yang sudah longgar dan main, biasanya karena bantalan atau baut yang aus.",
    analogy:
      "Seperti gagang pintu yang goyang. Masih menempel, tetapi sudah tidak mengunci dengan rapat.",
    how: "Bantalan yang aus atau baut yang kendor membuat sambungan punya ruang gerak berlebih. Ruang gerak ini menimbulkan bunyi dan membuat kendali motor kurang presisi. Contohnya setang yang ikut goyang saat digoyang pelan, atau roda yang bisa digerakkan ke samping saat motor diangkat.",
    signs: [
      "Bunyi klotak saat melewati jalan tidak rata",
      "Setang atau roda terasa goyang atau longgar",
      "Motor terasa kurang presisi saat menikung",
    ],
    ignored:
      "Kelonggaran makin besar dan merusak bagian di sekitarnya, dan kendali motor makin berkurang.",
    diy: "bengkel",
    diyWhy:
      "Memastikan bagian mana yang oblak, lalu mengencangkan atau mengganti bantalan, perlu alat dan pemeriksaan yang tepat. Bagian kendali motor menyangkut keselamatan, jadi serahkan ke bengkel.",
    ask: [
      "Bagian mana yang oblak? Boleh saya lihat dan rasakan?",
      "Penyebabnya bantalan aus atau baut kendor?",
    ],
    related: ["laher", "shock-absorber", "ban-dan-tekanan-angin"],
  },
  {
    id: "brebet",
    term: "Brebet",
    definition:
      "Mesin tersendat atau putus-putus saat digas, seperti kekurangan tenaga sesaat lalu normal lagi. Kadang disebut juga mbrebet.",
    category: "gejala_dan_istilah",
    related_components: ["Busi", "Filter udara", "Injector atau karburator"],
    categoryLabel: "Tenaga",
    short: "Mesin tersendat atau putus-putus saat digas.",
    analogy:
      "Seperti orang berlari yang napasnya putus-putus. Bahan bakar, udara, atau percikan apinya tidak datang dengan lancar.",
    how: "Mesin butuh tiga hal datang bersamaan dan tepat: bensin, udara, dan percikan api. Brebet muncul kalau salah satunya tidak lancar. Penyebab yang umum: busi aus, filter udara kotor, bensin kotor, karburator atau injector kotor, sensor bermasalah, atau pasokan bensin lemah. Karena penyebabnya banyak, gejala ini perlu dilacak satu per satu.",
    signs: [
      "Tersendat saat gas ditarik, terutama di putaran tertentu",
      "Tenaga hilang timbul",
      "Lebih parah setelah mengisi bensin dari tempat tertentu",
      "Putaran idle tidak stabil",
    ],
    ignored:
      "Tenaga dan irit bensin makin turun, dan motor bisa berhenti mendadak di jalan. Gejala ringan yang dibiarkan sering berkembang jadi lebih sulit dilacak.",
    diy: "hati",
    diyWhy:
      "Kalau busi dan filter udara mudah dijangkau, kamu boleh mengeceknya lewat tutorial. Pemeriksaan bensin, injector, karburator, dan sensor harus di bengkel karena menyangkut bensin dan kelistrikan.",
    ask: [
      "Penyebab brebet saya sudah dipastikan, bukan ditebak? Apa buktinya?",
      "Busi, filter udara, dan bensin sudah dicek lebih dulu?",
      "Kalau sudah dibersihkan dan masih brebet, pemeriksaan berikutnya apa?",
    ],
    related: ["busi", "filter-udara", "injector", "karburator", "pompa-bensin", "sensor"],
  },
  {
    id: "ngempos",
    term: "Ngempos",
    definition:
      "Tenaga terasa kosong saat gas ditarik: suara mesin naik, tetapi dorongan ke depan lemah, terutama di tanjakan atau saat membonceng.",
    category: "gejala_dan_istilah",
    related_components: ["CVT", "Busi", "Filter udara"],
    categoryLabel: "Tenaga",
    short: "Gas ditarik tetapi dorongannya lemah, seperti tenaga mesin tidak sampai ke roda.",
    analogy:
      "Seperti mengayuh sepeda dengan rantai yang kendor: kaki cepat berputar, tetapi sepeda tidak ikut melaju.",
    how: "Ada dua kelompok penyebab yang umum. Pertama, tenaga mesin turun, misalnya karena busi, filter udara, atau pasokan bensin. Kedua, tenaga tidak tersalur ke roda, misalnya V-belt, kampas ganda, atau roller yang aus pada matik, atau kopling yang aus pada motor manual. Membedakan keduanya penting sebelum mengganti komponen.",
    signs: [
      "Mesin berbunyi tinggi tetapi laju naik lambat",
      "Berat di tanjakan atau saat membonceng",
      "Bensin terasa lebih boros dari biasanya",
    ],
    ignored:
      "Komponen yang aus makin parah dan akhirnya motor bisa tidak mau melaju sama sekali.",
    diy: "bengkel",
    diyWhy:
      "Penyebabnya bisa di mesin atau di penggerak, dan membedakannya perlu pemeriksaan. Kamu boleh mengecek filter udara dan tekanan ban lewat tutorial, tetapi CVT dan kopling dikerjakan di bengkel.",
    ask: [
      "Tenaganya hilang di mesin atau di penggerak (CVT atau kopling)?",
      "V-belt, roller, dan kampas ganda saya kondisinya bagaimana?",
    ],
    related: ["selip", "cvt", "v-belt", "roller", "kampas-ganda"],
  },
  {
    id: "nyentak",
    term: "Nyentak",
    definition:
      "Motor menghentak atau menyentak saat gas dibuka lalu ditutup, atau saat mulai jalan. Sering juga disebut ndut-ndutan.",
    category: "gejala_dan_istilah",
    related_components: ["Rantai", "Gir", "CVT"],
    categoryLabel: "Tenaga",
    short: "Motor menghentak, bukan melaju halus, saat gas dibuka atau ditutup.",
    analogy:
      "Seperti mobil yang kopling-nya dilepas dengan kasar: tenaga datang tiba-tiba, bukan mengalir halus.",
    how: "Tenaga seharusnya tersalur halus dari mesin ke roda. Hentakan bisa muncul karena rantai terlalu kendor atau gir yang aus, bagian CVT yang kotor atau aus, kopling yang bermasalah, atau setelan gas dan campuran bensin yang kurang pas pada motor karburator.",
    signs: [
      "Menyentak saat gas dibuka atau ditutup",
      "Menyentak saat mulai jalan dari berhenti",
      "Terasa lebih jelas pada putaran rendah",
    ],
    ignored:
      "Komponen penggerak makin cepat aus karena menerima hentakan, dan berkendara jadi tidak nyaman.",
    diy: "hati",
    diyWhy:
      "Kamu boleh melihat kekencangan rantai lewat tutorial. Kalau masalahnya di CVT, kopling, atau setelan bensin, serahkan ke bengkel.",
    ask: [
      "Hentakan ini dari rantai dan gir, CVT, atau setelan bensin?",
      "Apakah rantai dan gir saya sudah waktunya diganti?",
    ],
    related: ["rantai", "cvt", "karburator", "jedug"],
  },
  {
    id: "selip",
    term: "Selip",
    definition:
      "Putaran mesin naik, tetapi laju motor tertinggal. Tenaga tidak sepenuhnya sampai ke roda.",
    category: "gejala_dan_istilah",
    related_components: ["V-belt", "Kampas ganda", "Kopling"],
    categoryLabel: "Tenaga",
    short: "Mesin meraung, tetapi motor melaju pelan.",
    analogy:
      "Seperti ban mobil yang berputar di lumpur: putarannya cepat, tetapi majunya sedikit.",
    how: "Pada motor matik, selip sering terkait V-belt yang aus atau licin, kampas ganda yang tipis, atau roller yang aus. Pada motor manual, kopling yang aus atau setelan yang kurang tepat bisa membuat tenaga tidak tersalur penuh. Rantai yang sangat kendor juga bisa terasa serupa.",
    signs: [
      "Mesin meraung tetapi laju tidak ikut naik",
      "Lebih terasa saat menanjak atau membonceng",
      "Bau seperti terbakar dari area CVT atau kopling",
    ],
    ignored:
      "Komponen yang selip menjadi panas dan aus makin cepat. Kalau dibiarkan, bisa rusak total hingga motor tidak bisa berjalan.",
    diy: "bengkel",
    diyWhy:
      "CVT dan kopling ada di dalam penutup yang harus dibuka dengan alat yang tepat. Kamu cukup mencatat kapan selipnya paling terasa.",
    ask: [
      "Yang selip V-belt, kampas ganda, roller, atau kopling?",
      "Apa saja yang perlu diganti sekaligus supaya tidak berulang?",
      "Boleh saya lihat komponen lama yang diganti?",
    ],
    related: ["ngempos", "cvt", "v-belt", "kampas-ganda", "mangkok-kopling"],
  },
  {
    id: "idle-tidak-stabil",
    term: "Idle naik-turun (langsam)",
    definition:
      "Putaran mesin saat diam (langsam atau idle) tidak stabil: naik turun sendiri, terlalu tinggi, atau terlalu rendah sampai hampir mati.",
    category: "gejala_dan_istilah",
    related_components: ["Throttle body", "Karburator", "Sensor"],
    categoryLabel: "Tenaga",
    short: "Putaran mesin saat diam tidak stabil, naik turun atau hampir mati.",
    analogy:
      "Seperti orang berdiri diam yang napasnya terengah-engah. Tanpa beban pun mesin tidak bisa tenang.",
    how: "Saat idle, mesin hanya memakai sedikit udara dan bensin yang diatur dengan teliti, jadi gangguan kecil pun terasa. Penyebab yang umum: saluran udara atau throttle body yang kotor, setelan idle atau campuran yang melenceng, busi aus, kebocoran udara di sambungan, atau sensor yang membaca keliru.",
    signs: [
      "Putaran naik turun sendiri saat motor berhenti",
      "Mesin hampir mati di lampu merah",
      "Putaran idle terlalu tinggi dan tidak mau turun",
    ],
    ignored:
      "Motor mudah mati di lampu merah dan makin sulit dihidupkan. Gejala ini juga bisa menutupi masalah lain yang belum terdeteksi.",
    diy: "bengkel",
    diyWhy:
      "Setelan idle dan pembersihan saluran udara perlu cara yang tepat, karena salah setel malah memperburuk. Kamu boleh mengecek busi dan filter udara lewat tutorial.",
    ask: [
      "Penyebab idle tidak stabil sudah dipastikan? Apa buktinya?",
      "Throttle body atau karburator perlu dibersihkan dan disetel?",
      "Ada kode kesalahan dari sensor?",
    ],
    related: ["throttle-body", "karburator", "sensor", "busi", "filter-udara"],
  },
  {
    id: "loyo",
    term: "Loyo",
    definition:
      "Tenaga motor terasa lemah, tarikan berat, dan lebih boros dibanding biasanya, tanpa bunyi atau tanda yang jelas.",
    category: "gejala_dan_istilah",
    related_components: ["Filter udara", "Busi", "Ban"],
    categoryLabel: "Tenaga",
    short: "Tarikan terasa berat dan lemah, bensin lebih boros dari biasanya.",
    analogy:
      "Seperti berlari dengan sepatu yang lebih berat dari biasanya. Masih bisa, tetapi cepat lelah.",
    how: "Tenaga yang turun pelan-pelan biasanya karena banyak hal kecil menumpuk: filter udara kotor, busi aus, oli yang sudah lama, tekanan ban kurang, atau CVT yang mulai aus pada matik. Karena turunnya perlahan, pemilik sering baru sadar setelah lama.",
    signs: [
      "Tarikan terasa lebih berat dibanding dulu",
      "Bensin lebih boros tanpa perubahan cara berkendara",
      "Laju maksimum menurun",
    ],
    ignored:
      "Komponen yang bekerja lebih keras jadi makin cepat aus, dan pemborosan bensin terus berjalan.",
    diy: "hati",
    diyWhy:
      "Kamu boleh mengecek tekanan ban, level oli, dan kondisi filter udara serta busi lewat tutorial. Kalau semuanya normal tetapi tenaga tetap lemah, serahkan ke bengkel.",
    ask: [
      "Apa saja yang perlu diperiksa lebih dulu untuk tenaga yang turun?",
      "Apakah servis rutin saya sudah sesuai jadwal?",
    ],
    related: ["filter-udara", "busi", "oli-mesin", "ban-dan-tekanan-angin", "tune-up"],
  },
  {
    id: "susah-hidup",
    term: "Susah hidup",
    definition:
      "Motor sulit dihidupkan: harus distarter berulang, atau mesin berputar tetapi tidak mau menyala.",
    category: "gejala_dan_istilah",
    related_components: ["Aki", "Busi", "Pompa bensin"],
    categoryLabel: "Menyala",
    short: "Motor sulit menyala, harus distarter berkali-kali.",
    analogy:
      "Seperti kompor yang sulit menyala: bisa karena gas kurang, korek lemah, atau udaranya tidak pas.",
    how: "Mesin butuh listrik untuk memutar dan memercikkan api, serta bensin dan udara yang tepat. Kalau starter berputar normal tetapi mesin tidak menyala, curigai busi, bensin, atau udara. Kalau starter lemah atau tidak berputar, curigai aki dan sambungan listrik. Perbedaan ini membantu mempersempit penyebab.",
    signs: [
      "Starter berputar normal tetapi mesin tidak menyala",
      "Lebih sulit di pagi hari atau saat mesin dingin",
      "Harus digas sedikit supaya mau menyala",
    ],
    ignored:
      "Aki dan starter ikut terkuras, dan motor bisa tidak mau menyala sama sekali saat dibutuhkan.",
    diy: "hati",
    diyWhy:
      "Kamu boleh melihat apakah terminal aki berkarat atau longgar dan mengecek busi lewat tutorial. Jangan menstarter terus-menerus karena bisa membanjiri mesin dan menguras aki. Pemeriksaan bensin dan sistem pengapian di bengkel.",
    ask: [
      "Susah hidupnya karena listrik, bensin, atau udara? Apa buktinya?",
      "Aki dan busi saya sudah dites?",
    ],
    related: ["starter-lemah", "aki", "busi", "pompa-bensin", "karburator", "injector"],
  },
  {
    id: "starter-lemah",
    term: "Starter lemah",
    definition:
      "Starter berputar pelan, berbunyi “ngik-ngik”, atau hanya klik tanpa memutar mesin.",
    category: "gejala_dan_istilah",
    related_components: ["Aki", "Dinamo starter", "Terminal aki"],
    categoryLabel: "Menyala",
    short: "Starter lemah atau hanya berbunyi ngik-ngik dan tidak memutar mesin.",
    analogy:
      "Seperti senter yang baterainya hampir habis: masih menyala, tetapi redup dan tidak bertahan.",
    how: "Starter butuh arus listrik besar dalam waktu singkat. Kalau aki lemah, terminal berkarat, kabel longgar, atau dinamo starter aus, arus tidak cukup untuk memutar mesin. Kalau aki baru diganti tetapi masih lemah, sistem pengisiannya patut dicurigai.",
    signs: [
      "Bunyi ngik-ngik atau klik saat tombol starter ditekan",
      "Mesin berputar pelan dan berat",
      "Lampu meredup saat starter ditekan",
    ],
    ignored:
      "Motor bisa tiba-tiba tidak mau menyala sama sekali. Menstarter terus-menerus malah memperlemah aki dan memanaskan dinamo.",
    diy: "hati",
    diyWhy:
      "Kamu boleh melihat terminal aki dari luar tanpa melepasnya, lewat tutorial cek aki dan terminal. Mengukur aki dan memperbaiki dinamo starter atau pengisian harus di bengkel.",
    ask: [
      "Tegangan aki dan pengisian sudah diukur? Hasilnya bagaimana?",
      "Yang lemah akinya, dinamo starter, atau sambungannya?",
    ],
    related: ["aki", "sistem-charging", "dinamo-starter"],
  },
  {
    id: "mati-mendadak",
    term: "Mati mendadak",
    definition:
      "Mesin mati tiba-tiba saat dikendarai atau saat berhenti, tanpa peringatan.",
    category: "gejala_dan_istilah",
    related_components: ["Aki", "Pompa bensin", "Sensor"],
    categoryLabel: "Menyala",
    short: "Mesin mati sendiri tanpa peringatan, saat jalan atau saat berhenti.",
    analogy:
      "Seperti lampu yang tiba-tiba padam karena aliran listriknya terputus sesaat. Penyebabnya bisa di listrik, bensin, atau pengapian.",
    how: "Mesin mati kalau salah satu kebutuhan dasarnya terputus: listrik, percikan api, bensin, atau udara. Penyebab yang umum: aki atau pengisian bermasalah, sambungan kabel longgar, pasokan bensin terputus (pompa atau saringan), sensor yang rusak, atau busi. Karena sifatnya hilang timbul, mencatat kapan terjadinya sangat membantu mekanik.",
    signs: [
      "Mati saat berhenti di lampu merah, lalu bisa dihidupkan lagi",
      "Mati saat gas ditarik atau saat tanjakan",
      "Mati bersamaan dengan lampu yang meredup",
      "Mati setelah motor panas, lalu bisa hidup setelah dingin",
    ],
    ignored:
      "Motor bisa mati di tempat berbahaya seperti di tengah persimpangan atau jalan cepat. Ini menyangkut keselamatan, jangan ditunda.",
    diy: "bengkel",
    diyWhy:
      "Penyebabnya bisa di listrik, bensin, atau pengapian, dan menyangkut keselamatan di jalan. Kamu cukup mencatat kapan dan dalam kondisi apa motor mati, lalu serahkan ke bengkel.",
    ask: [
      "Mati mendadaknya dari listrik, bensin, atau pengapian? Apa buktinya?",
      "Pompa bensin, aki, dan sistem pengisian sudah dites?",
      "Ada kode kesalahan yang terbaca?",
    ],
    related: ["aki", "sistem-charging", "pompa-bensin", "sensor", "busi"],
  },
  {
    id: "overheat",
    term: "Overheat",
    definition:
      "Mesin terlalu panas dari batas normal. Pada motor berpendingin cairan, biasanya ditandai indikator suhu menyala.",
    category: "gejala_dan_istilah",
    related_components: ["Oli mesin", "Radiator", "Kipas pendingin"],
    categoryLabel: "Suhu",
    short: "Mesin terlalu panas, bisa merusak bagian dalam kalau dilanjutkan.",
    analogy:
      "Seperti demam tinggi pada manusia. Gejalanya terasa dari luar, tetapi penyebabnya ada di dalam dan perlu dicari.",
    how: "Mesin menghasilkan panas yang harus dibuang lewat oli, udara yang mengalir ke mesin, dan, pada motor berpendingin cairan, cairan pendingin serta radiator. Panas berlebih muncul karena oli kurang atau sudah lama, cairan pendingin kurang atau bocor, kipas radiator tidak bekerja, campuran bensin terlalu kurus, atau macet panjang dalam cuaca panas.",
    signs: [
      "Indikator suhu menyala (kalau motormu punya)",
      "Mesin terasa sangat panas dan tenaga turun",
      "Bunyi ngelitik atau mesin terasa kasar",
      "Cairan pendingin cepat berkurang (pada motor berpendingin cairan)",
    ],
    ignored:
      "Panas berlebih bisa melengkungkan atau merusak bagian dalam mesin seperti kepala silinder dan piston, dan perbaikannya mahal.",
    diy: "bengkel",
    diyWhy:
      "Kalau motor terlalu panas, minggir, matikan mesin, dan biarkan dingin dulu. Jangan membuka tutup radiator saat mesin panas karena cairan bisa menyembur. Penyebabnya harus dicari di bengkel.",
    ask: [
      "Penyebab panas berlebih motor saya apa: oli, pendingin, kipas, atau campuran bensin?",
      "Apakah ada kerusakan akibat panas yang perlu dicek?",
    ],
    related: ["oli-mesin", "ngelitik", "overhaul"],
  },
  {
    id: "ngebul-putih",
    term: "Ngebul putih",
    definition:
      "Asap putih dari knalpot. Asap tipis saat mesin masih dingin di pagi hari umumnya wajar, sedangkan asap putih tebal yang terus-menerus perlu dicek.",
    category: "gejala_dan_istilah",
    related_components: ["Knalpot", "Ruang bakar"],
    categoryLabel: "Asap",
    short: "Asap putih dari knalpot. Tipis saat mesin dingin biasanya wajar, tebal dan terus-menerus perlu dicek.",
    analogy:
      "Seperti napas yang berembun di udara dingin. Sebentar saja itu wajar, tetapi kalau terus mengepul dan banyak, ada yang tidak biasa.",
    how: "Uap air hasil pembakaran bisa terlihat putih saat mesin dingin dan hilang setelah panas. Asap putih tebal yang tidak hilang bisa menandakan cairan lain ikut terbakar, misalnya cairan pendingin yang bocor ke ruang bakar pada motor berpendingin cairan, atau oli dalam jumlah besar. Bau dan kondisi saat muncul membantu membedakannya.",
    signs: [
      "Asap putih tebal yang tidak hilang setelah mesin panas",
      "Bau manis menyengat dari knalpot",
      "Cairan pendingin atau oli cepat berkurang",
    ],
    ignored:
      "Kalau cairan masuk ke ruang bakar, bagian dalam mesin bisa rusak berat. Jangan dikendarai terus kalau asapnya tebal dan terus-menerus.",
    diy: "bengkel",
    diyWhy:
      "Asap putih yang tebal menunjukkan kemungkinan masalah di dalam mesin. Kamu cukup mencatat kapan munculnya, baunya, dan apakah level oli atau pendingin turun.",
    ask: [
      "Asap putih ini hanya uap atau ada cairan yang ikut terbakar?",
      "Level oli dan pendingin saya sudah dicek?",
    ],
    related: ["knalpot", "oli-mesin", "overhaul"],
  },
  {
    id: "ngebul-hitam",
    term: "Ngebul hitam",
    definition:
      "Asap hitam dari knalpot, biasanya tanda campuran terlalu banyak bensin sehingga tidak terbakar sempurna.",
    category: "gejala_dan_istilah",
    related_components: ["Filter udara", "Karburator atau injector", "Busi"],
    categoryLabel: "Asap",
    short: "Asap hitam dari knalpot, tanda bensin terlalu banyak atau udara terlalu sedikit.",
    analogy:
      "Seperti api lilin yang berjelaga karena kekurangan udara. Bahan bakarnya melimpah, tetapi tidak terbakar bersih.",
    how: "Asap hitam muncul kalau bensin yang masuk terlalu banyak atau udaranya kurang. Penyebab yang umum: filter udara kotor, setelan campuran karburator terlalu kaya, injector bocor atau kotor, busi aus, atau sensor yang membaca keliru.",
    signs: [
      "Asap hitam, terutama saat gas ditarik",
      "Bau bensin mentah dari knalpot",
      "Boros bensin dan tarikan berat",
      "Ujung knalpot berjelaga hitam",
    ],
    ignored:
      "Bensin terbuang, ruang bakar dan busi cepat kotor, dan tenaga menurun.",
    diy: "hati",
    diyWhy:
      "Kamu boleh melihat kondisi filter udara dan busi lewat tutorial. Setelan campuran, karburator, dan injector harus di bengkel.",
    ask: [
      "Penyebab asap hitam di motor saya: filter udara, karburator atau injector, atau sensor?",
      "Setelan campuran bensin sudah dicek?",
    ],
    related: ["filter-udara", "karburator", "injector", "busi", "medok"],
  },
  {
    id: "ngebul-biru",
    term: "Ngebul biru",
    definition:
      "Asap kebiruan atau keabu-abuan dari knalpot, biasanya tanda oli ikut terbakar di dalam mesin.",
    category: "gejala_dan_istilah",
    related_components: ["Piston", "Ring piston", "Sil klep"],
    categoryLabel: "Asap",
    short: "Asap kebiruan dari knalpot, sering tanda oli ikut terbakar di ruang bakar.",
    analogy:
      "Seperti minyak yang tumpah ke wajan panas lalu berasap. Oli seharusnya hanya melumasi, bukan ikut terbakar.",
    how: "Oli yang masuk ke ruang bakar ikut terbakar dan menghasilkan asap kebiruan dengan bau khas. Penyebabnya bisa ring piston atau dinding silinder yang aus, atau sil klep yang bocor. Biasanya diiringi oli yang cepat berkurang.",
    signs: [
      "Asap kebiruan terutama saat gas ditarik atau saat mesin baru dihidupkan",
      "Oli cepat berkurang tanpa ada bocoran yang terlihat",
      "Bau oli terbakar dari knalpot",
    ],
    ignored:
      "Oli terus berkurang dan mesin bisa kekurangan pelumas. Kerusakannya cenderung membesar kalau dibiarkan.",
    diy: "bengkel",
    diyWhy:
      "Penyebabnya ada di bagian dalam mesin. Kamu boleh mengecek level oli secara berkala dan mencatat seberapa cepat turunnya.",
    ask: [
      "Oli terbakar ini dari ring piston, sil klep, atau penyebab lain?",
      "Apakah ada opsi perbaikan yang lebih ringan sebelum overhaul?",
      "Boleh saya lihat buktinya?",
    ],
    related: ["oli-mesin", "overhaul", "knalpot", "oli-berkurang"],
  },
  {
    id: "medok",
    term: "Medok",
    definition:
      "Istilah bengkel untuk campuran bensin yang terlalu banyak (terlalu kaya) dibanding udara, atau mesin yang terasa “basah” oleh bensin.",
    category: "gejala_dan_istilah",
    related_components: ["Karburator atau injector", "Filter udara", "Busi"],
    categoryLabel: "Asap",
    short: "Campuran bensin terlalu banyak, ditandai bau bensin menyengat dan boros.",
    analogy:
      "Seperti menuang terlalu banyak sirup ke sedikit air: terlalu pekat dan tidak tercampur dengan pas.",
    how: "Mesin butuh perbandingan bensin dan udara yang tepat. Kalau bensinnya terlalu banyak, sebagian tidak terbakar dan keluar lewat knalpot. Penyebabnya bisa filter udara kotor, setelan karburator terlalu kaya, injector bocor, atau sensor yang keliru.",
    signs: [
      "Bau bensin mentah menyengat dari knalpot",
      "Busi basah atau hitam berjelaga",
      "Boros bensin dan kadang asap hitam",
      "Mesin susah hidup saat sudah panas",
    ],
    ignored:
      "Bensin terbuang, busi dan ruang bakar cepat kotor, dan oli bisa terkontaminasi bensin.",
    diy: "bengkel",
    diyWhy:
      "Setelan campuran menyangkut sistem bensin dan harus dikerjakan di bengkel. Kamu boleh mengecek filter udara lewat tutorial.",
    ask: [
      "Medoknya karena setelan, filter udara, injector, atau sensor?",
      "Apakah oli saya perlu diganti karena tercampur bensin?",
    ],
    related: ["ngebul-hitam", "karburator", "injector", "filter-udara"],
  },
  {
    id: "bau-gosong",
    term: "Bau gosong",
    definition:
      "Bau seperti terbakar dari motor. Sumbernya bisa kabel atau komponen listrik, kampas rem atau kopling yang kepanasan, V-belt, atau oli yang menetes ke bagian panas.",
    category: "gejala_dan_istilah",
    related_components: ["Kabel", "Sekring", "Kampas"],
    categoryLabel: "Asap & bau",
    short: "Bau terbakar dari motor, bisa dari listrik, rem, kopling, belt, atau oli di bagian panas.",
    analogy:
      "Seperti bau setrika yang lupa dimatikan. Ada sesuatu yang terlalu panas dan perlu segera dicari sebelum lebih buruk.",
    how: "Bau gosong menandakan ada bagian yang terlalu panas atau terbakar. Arah baunya membantu: bau plastik atau karet terbakar mengarah ke kabel atau V-belt, bau menyengat dari area roda mengarah ke rem, dan bau oli terbakar mengarah ke rembesan di dekat mesin atau knalpot.",
    signs: [
      "Bau plastik atau karet terbakar",
      "Bau menyengat dari area roda setelah menggunakan rem",
      "Asap tipis dari bawah jok atau bodi",
      "Bau oli terbakar dekat mesin atau knalpot",
    ],
    ignored:
      "Kabel yang terbakar atau oli yang menetes ke bagian panas bisa menyebabkan kebakaran. Jangan ditunda.",
    diy: "bengkel",
    diyWhy:
      "Berhenti di tempat aman, matikan mesin, dan jangan lanjutkan berkendara kalau bau atau asap masih ada. Jangan menyentuh kabel atau bagian yang panas. Pemeriksaan harus di bengkel.",
    ask: [
      "Bau gosongnya dari kabel, rem, belt, atau oli?",
      "Ada kabel atau bagian yang meleleh? Boleh saya lihat?",
    ],
    related: ["aki", "sistem-charging", "kampas-rem", "v-belt"],
  },
  {
    id: "rembes",
    term: "Rembes",
    definition:
      "Cairan menetes pelan atau merembes dari sambungan, penutup, atau sil, meninggalkan area basah atau bercak, biasanya oli.",
    category: "gejala_dan_istilah",
    related_components: ["Sil", "Packing", "Baut"],
    categoryLabel: "Kebocoran",
    short: "Cairan, biasanya oli, merembes pelan dari sambungan atau sil.",
    analogy:
      "Seperti keran yang tidak sepenuhnya rapat. Tetesannya kecil, tetapi lama-lama hilang banyak.",
    how: "Packing, sil, atau baut yang kendor lama-lama tidak rapat lagi karena aus atau mengeras. Rembesan yang kecil mudah luput, dan biasanya hanya terlihat sebagai bercak basah atau debu yang menempel lengket di area tertentu.",
    signs: [
      "Bercak basah atau debu lengket di sekitar mesin, gardan, atau tabung shock",
      "Noda oli di tempat parkir",
      "Level oli perlahan turun",
    ],
    ignored:
      "Cairan yang terus berkurang bisa membuat mesin atau gardan kekurangan pelumas. Oli yang menetes ke bagian panas juga berisiko.",
    diy: "hati",
    diyWhy:
      "Kamu boleh mengamati, mencatat lokasi dan warna cairan, serta membersihkan area luar seperti di tutorial pengenalan kebocoran. Mengganti sil atau packing dikerjakan di bengkel.",
    ask: [
      "Rembesan ini dari sil, packing, atau baut yang kendor?",
      "Seberapa serius, dan perlu ditangani sekarang?",
    ],
    related: ["oli-mesin", "oli-gardan", "shock-absorber", "minyak-rem"],
  },
  {
    id: "oli-berkurang",
    term: "Oli cepat berkurang",
    definition:
      "Oli mesin cepat turun dari penanda level dalam waktu singkat, walaupun tidak terlihat menetes.",
    category: "gejala_dan_istilah",
    related_components: ["Oli mesin", "Sil", "Ring piston"],
    categoryLabel: "Kebocoran",
    short: "Oli cepat turun levelnya, kadang tanpa tetesan yang terlihat.",
    analogy:
      "Seperti air di ember yang pelan-pelan hilang. Bisa bocor di bawah, atau menguap, atau terpakai tanpa kamu sadari.",
    how: "Oli bisa berkurang karena bocor keluar (rembes di sil atau packing) atau karena ikut terbakar di dalam mesin sehingga muncul asap kebiruan. Pemakaian sedikit antar penggantian itu wajar pada sebagian motor, tetapi penurunan yang cepat bukan hal yang wajar.",
    signs: [
      "Level oli turun jauh sebelum jadwal ganti",
      "Asap kebiruan dari knalpot",
      "Bercak oli di bawah motor atau sekitar mesin",
    ],
    ignored:
      "Mesin yang kekurangan oli aus sangat cepat dan bisa rusak berat. Jangan ditunda.",
    diy: "hati",
    diyWhy:
      "Kamu boleh mengecek level oli secara berkala dan mencatat seberapa cepat turunnya. Penyebabnya harus dicari di bengkel.",
    ask: [
      "Olinya bocor keluar atau ikut terbakar?",
      "Seberapa banyak oli yang berkurang itu masih wajar untuk motor saya?",
    ],
    related: ["oli-mesin", "rembes", "ngebul-biru"],
  },
  {
    id: "blong",
    term: "Blong",
    definition:
      "Rem tidak berfungsi atau daya pengeremannya sangat lemah saat tuas atau pedal ditekan.",
    category: "gejala_dan_istilah",
    related_components: ["Minyak rem", "Kampas rem", "Kaliper"],
    categoryLabel: "Rem",
    short: "Rem tidak bekerja atau sangat lemah. Berbahaya, jangan dikendarai.",
    analogy:
      "Seperti menginjak pedal yang tidak terhubung ke apa pun. Gerakannya ada, tetapi tidak ada yang menahan.",
    how: "Rem hidrolik bekerja lewat minyak rem yang meneruskan tekanan ke kampas. Daya rem hilang kalau ada kebocoran, udara di dalam sistem, kampas yang habis, atau minyak rem yang sudah rusak. Pada rem tromol, kabel atau setelan yang kendor juga bisa menyebabkannya.",
    signs: [
      "Tuas atau pedal rem terasa empuk, terlalu dalam, atau bisa ditekan penuh",
      "Motor tidak melambat walau rem ditekan",
      "Ada rembesan minyak rem di sekitar tuas, selang, atau kaliper",
    ],
    ignored:
      "Ini menyangkut keselamatan jiwa. Jangan ditunda dan jangan dikendarai sebelum diperbaiki.",
    diy: "bengkel",
    diyWhy:
      "Jangan dikendarai. Kamu boleh melihat dari luar apakah ada rembesan atau level minyak turun, tetapi perbaikannya wajib di bengkel.",
    ask: [
      "Penyebab rem blong pada motor saya apa: kebocoran, udara, atau kampas?",
      "Apa saja yang diganti, dan boleh saya lihat komponen lamanya?",
      "Apakah sistem rem sudah diuji sebelum motor dikembalikan?",
    ],
    related: ["minyak-rem", "kampas-rem", "rem-seret"],
  },
  {
    id: "dol",
    term: "Dol",
    definition:
      "Istilah bengkel untuk ulir, baut, atau bagian yang sudah aus atau rusak sehingga tidak bisa menahan atau mengencang lagi. Misalnya “baut dol” atau “ulir dol”.",
    category: "gejala_dan_istilah",
    related_components: ["Baut", "Ulir"],
    categoryLabel: "Istilah",
    short: "Ulir atau bagian yang sudah aus sehingga tidak lagi menahan atau mengencang.",
    analogy:
      "Seperti sekrup yang lubang kayunya sudah longgar: diputar berapa kali pun tidak mau kencang.",
    how: "Ulir pada baut dan lubangnya saling mengunci lewat alurnya. Kalau alur itu aus, rusak karena dipaksa, atau terlalu kencang, kuncian hilang dan baut berputar tanpa menahan. Ini sering terjadi pada baut pembuangan oli atau busi yang dikencangkan berlebihan.",
    signs: [
      "Baut diputar terus tetapi tidak menjadi kencang",
      "Baut atau busi terasa goyang di lubangnya",
      "Rembesan di sekitar baut walau sudah dikencangkan",
    ],
    ignored:
      "Bagian yang dol tidak bisa menahan, sehingga bisa lepas atau bocor. Kalau terus dipaksa, kerusakannya makin besar.",
    diy: "bengkel",
    diyWhy:
      "Jangan memaksa mengencangkan lebih jauh. Memperbaiki ulir dol perlu alat khusus. Kalau baut terasa tidak mau kencang, berhenti dan ke bengkel.",
    ask: [
      "Ulir mana yang dol dan bagaimana memperbaikinya?",
      "Ada risiko kerusakan lain karena ulir ini dol?",
    ],
    related: ["oli-mesin", "busi"],
  },
  {
    id: "rem-seret",
    term: "Rem seret",
    definition:
      "Rem tidak lepas sempurna setelah tuas atau pedal dilepas, sehingga roda terasa berat atau seperti tertahan.",
    category: "gejala_dan_istilah",
    related_components: ["Kaliper", "Kampas rem", "Cakram atau tromol"],
    categoryLabel: "Rem",
    short: "Rem tidak lepas sepenuhnya, roda terasa berat dan bisa panas.",
    analogy:
      "Seperti berjalan sambil sebelah kaki diganjal. Bergerak, tetapi ada yang menahan terus.",
    how: "Setelah tuas atau pedal dilepas, kampas seharusnya menjauh dari cakram atau tromol. Kalau mekanismenya macet karena kotoran, karat, pegas yang lemah, piston kaliper yang seret, atau setelan yang terlalu rapat, kampas terus menggesek.",
    signs: [
      "Roda terasa berat saat motor didorong",
      "Area roda terasa panas setelah berjalan",
      "Bau menyengat dari area rem",
      "Bunyi gesekan halus yang terus terdengar",
    ],
    ignored:
      "Kampas habis lebih cepat, rem panas dan kurang pakem, dan bensin lebih boros.",
    diy: "bengkel",
    diyWhy:
      "Jangan membongkar rem sendiri. Kamu boleh mencatat roda mana yang terasa berat dan apakah ada bau atau panas.",
    ask: [
      "Rem seret karena kaliper, pegas, atau setelan?",
      "Apakah kampas dan cakram atau tromol sudah aus karena seret?",
    ],
    related: ["kampas-rem", "minyak-rem", "blong"],
  },
  {
    id: "peyang",
    term: "Peyang",
    definition:
      "Velg atau pelek yang bengkok atau penyok sehingga tidak lagi bulat lurus saat berputar.",
    category: "gejala_dan_istilah",
    related_components: ["Velg", "Ban", "Laher roda"],
    categoryLabel: "Roda",
    short: "Velg bengkok atau penyok, roda tidak berputar lurus.",
    analogy:
      "Seperti piring yang melengkung lalu diputar. Tidak lagi rata, jadi bergoyang saat berputar.",
    how: "Benturan keras dengan lubang atau trotoar dapat membengkokkan velg. Velg yang bengkok membuat roda berputar tidak bulat sehingga timbul getaran, ban aus tidak merata, dan angin bisa bocor di sambungan ban dan velg. Peyang kecil kadang bisa diluruskan, yang parah perlu diganti.",
    signs: [
      "Getaran di setang atau motor pada laju tertentu",
      "Velg terlihat bergoyang saat diputar",
      "Tekanan angin turun terus tanpa ada paku",
      "Ban aus tidak merata",
    ],
    ignored:
      "Getaran mengganggu, ban dan bantalan cepat aus, dan velg yang retak bisa patah saat laju tinggi.",
    diy: "bengkel",
    diyWhy:
      "Kamu boleh melihat apakah velg tampak penyok atau bergoyang, tetapi meluruskan atau mengganti velg dikerjakan di bengkel.",
    ask: [
      "Peyangnya masih bisa diluruskan atau harus diganti?",
      "Ada retakan di velg yang perlu dicek?",
      "Perlu balancing setelah diperbaiki?",
    ],
    related: ["ban-dan-tekanan-angin", "balancing", "setang-bergetar"],
  },
  {
    id: "limbung",
    term: "Limbung",
    definition:
      "Motor terasa oleng atau tidak stabil, terutama pada laju tertentu, saat menikung, atau di jalan lurus.",
    category: "gejala_dan_istilah",
    related_components: ["Ban", "Shock absorber", "Bantalan setang"],
    categoryLabel: "Roda",
    short: "Motor terasa oleng atau tidak stabil saat berjalan.",
    analogy:
      "Seperti naik sepeda dengan roda yang kempis atau setang yang longgar: sulit menjaga arah dengan mantap.",
    how: "Stabilitas motor dipengaruhi banyak hal: tekanan ban, kondisi ban, roda yang lurus, shock absorber, bantalan setang dan roda, serta kekencangan baut. Kalau salah satu bermasalah, motor terasa goyang, berat sebelah, atau sulit dikendalikan.",
    signs: [
      "Motor oleng di jalan lurus pada laju tertentu",
      "Terasa goyang atau tidak mantap saat menikung",
      "Setang terasa ringan atau longgar",
    ],
    ignored:
      "Kendali motor berkurang, dan ini menyangkut keselamatan, terutama saat laju tinggi atau jalan basah.",
    diy: "hati",
    diyWhy:
      "Kamu boleh mengecek tekanan ban dan melihat kondisinya lewat tutorial. Kalau tekanan sudah benar tetapi masih limbung, jangan dikendarai jauh dan serahkan ke bengkel.",
    ask: [
      "Limbungnya dari ban, velg, shock, atau bantalan setang?",
      "Ada bagian kaki-kaki yang longgar?",
    ],
    related: ["ban-dan-tekanan-angin", "shock-absorber", "peyang", "oblak"],
  },
  {
    id: "ban-aus",
    term: "Ban aus",
    definition:
      "Alur telapak ban sudah menipis atau habis sehingga cengkeraman ke jalan berkurang, terutama di jalan basah.",
    category: "gejala_dan_istilah",
    related_components: ["Ban", "Velg"],
    categoryLabel: "Roda",
    short: "Alur ban sudah menipis, cengkeraman berkurang, terutama di jalan basah.",
    analogy:
      "Seperti sol sepatu yang sudah licin. Masih terlihat utuh, tetapi tidak lagi menahan di permukaan basah.",
    how: "Alur di telapak ban berfungsi mencengkeram jalan dan mengalirkan air. Alur makin menipis seiring pemakaian, lebih cepat kalau tekanan tidak tepat. Sebagian ban punya penanda batas aus berupa tonjolan kecil di dalam alur. Kalau permukaan ban sudah rata dengan penanda itu, ban sudah waktunya diganti.",
    signs: [
      "Alur ban hampir rata dengan penanda batas aus",
      "Telapak ban licin atau mengilap",
      "Aus tidak merata di tengah atau tepi",
      "Retakan halus pada karet ban",
    ],
    ignored:
      "Jarak berhenti makin panjang dan motor mudah tergelincir di jalan basah. Ban yang terlalu tipis lebih mudah bocor atau pecah.",
    diy: "boleh",
    diyWhy:
      "Melihat kondisi alur dan penanda aus boleh kamu lakukan tanpa alat. Mengganti ban dikerjakan di bengkel.",
    ask: [
      "Ban saya sudah mencapai batas aus? Boleh saya lihat penandanya?",
      "Ban depan dan belakang perlu diganti bersamaan?",
      "Ban yang dipasang sesuai ukuran yang dianjurkan untuk motor saya?",
    ],
    related: ["ban-dan-tekanan-angin", "peyang", "balancing"],
  },
  {
    id: "turun-mesin",
    term: "Turun mesin",
    definition:
      "Pekerjaan membongkar mesin dari rangka motor untuk memeriksa dan memperbaiki bagian dalamnya. Dalam praktik sehari-hari sering disebut bersamaan dengan overhaul.",
    category: "gejala_dan_istilah",
    related_components: ["Mesin", "Piston", "Klep"],
    categoryLabel: "Servis",
    short: "Mesin dilepas dari rangka lalu dibongkar untuk memeriksa dan memperbaiki bagian dalam.",
    analogy:
      "Seperti memindahkan pasien ke ruang operasi sebelum dibedah. Mesin harus dikeluarkan dulu supaya bagian dalamnya bisa dijangkau.",
    how: "Untuk perbaikan di dalam mesin seperti piston, silinder, klep, atau kruk as, kadang mesin harus dilepas dari rangka agar bisa dibongkar dengan benar. Setelah diperiksa dan bagian yang aus diganti, mesin dirakit dan dipasang kembali. Pekerjaannya besar dan butuh waktu beberapa hari.",
    signs: [
      "Bengkel menyebut ada kerusakan di bagian dalam mesin",
      "Tenaga turun drastis atau ada bunyi kasar dari dalam mesin",
      "Asap tebal terus-menerus atau oli cepat berkurang",
    ],
    ignored:
      "Kerusakan di dalam mesin bisa membesar. Karena keputusannya besar, minta penjelasan tertulis dan bukti kerusakan sebelum menyetujui.",
    diy: "bengkel",
    diyWhy:
      "Pekerjaan ini membutuhkan alat dan keahlian khusus. Tidak untuk dikerjakan sendiri.",
    ask: [
      "Apa bukti kerusakan di dalam mesin? Boleh saya lihat?",
      "Apakah ada pilihan yang lebih ringan dari turun mesin?",
      "Mohon rincian pekerjaan dan komponen yang diganti secara tertulis. Boleh saya minta komponen lamanya?",
    ],
    related: ["overhaul", "tune-up", "servis-rutin"],
  },
  {
    id: "kuras",
    term: "Kuras",
    definition:
      "Mengeluarkan cairan atau kotoran lama sampai tuntas, lalu mengisi yang baru. Misalnya kuras oli, kuras tangki, atau kuras minyak rem.",
    category: "gejala_dan_istilah",
    related_components: ["Oli", "Tangki", "Minyak rem"],
    categoryLabel: "Servis",
    short: "Membuang cairan lama sampai habis lalu mengisi yang baru.",
    analogy:
      "Seperti mengganti air akuarium sampai bersih, bukan hanya menambah air baru ke air yang keruh.",
    how: "Pada kuras oli, oli lama dibiarkan mengalir sampai habis. Pada kuras tangki, bensin dan kotoran di dasar tangki dikeluarkan dan dibersihkan. Pada kuras minyak rem, minyak lama diganti dan udara dikeluarkan dari sistem. Tiap jenis kuras berbeda risiko dan caranya.",
    signs: [
      "Oli sudah lama atau kotor",
      "Ada kotoran atau karat di bensin atau tangki",
      "Minyak rem sudah lama dan rem terasa kurang pakem",
    ],
    ignored:
      "Cairan yang sudah kotor atau lama menurunkan kinerja dan bisa merusak komponen yang dilaluinya.",
    diy: "hati",
    diyWhy:
      "Kuras oli boleh kamu coba kalau terbiasa, ikuti tutorial “Mengganti oli mesin”. Kuras tangki dan minyak rem menyangkut bensin dan rem, jadi serahkan ke bengkel.",
    ask: [
      "Yang dikuras apa, dan bagian mana yang ikut dibersihkan?",
      "Apa alasan kuras ini perlu dilakukan sekarang?",
    ],
    related: ["oli-mesin", "minyak-rem", "servis-rutin"],
  },
  {
    id: "balancing",
    term: "Balancing",
    definition:
      "Menyeimbangkan bobot roda dengan menambahkan pemberat kecil di velg, supaya roda berputar halus tanpa getaran.",
    category: "gejala_dan_istilah",
    related_components: ["Ban", "Velg"],
    categoryLabel: "Servis",
    short: "Menyeimbangkan bobot roda dengan pemberat kecil supaya tidak bergetar.",
    analogy:
      "Seperti menyeimbangkan mesin cuci yang pakaiannya menumpuk di satu sisi. Setelah merata, putarannya halus.",
    how: "Ban dan velg hampir tidak pernah sama berat di semua sisinya. Di mesin balancing, roda diputar untuk mencari sisi yang lebih berat, lalu pemberat kecil dipasang di sisi berlawanan. Balancing biasanya dikerjakan setelah ganti ban atau kalau setang bergetar.",
    signs: [
      "Setang atau motor bergetar pada laju tertentu",
      "Baru ganti ban dan terasa bergetar",
      "Ban aus tidak merata",
    ],
    ignored:
      "Getaran membuat ban dan bantalan cepat aus dan tidak nyaman. Pada laju tinggi dapat mengurangi kendali.",
    diy: "bengkel",
    diyWhy:
      "Balancing butuh mesin khusus. Tidak untuk dikerjakan sendiri. Kamu cukup mengamati kapan getaran muncul.",
    ask: [
      "Apakah roda saya perlu balancing atau ada masalah lain seperti velg peyang?",
      "Apakah balancing termasuk saat ganti ban?",
    ],
    related: ["setang-bergetar", "peyang", "ban-dan-tekanan-angin"],
  },
  {
    id: "setel-klep",
    term: "Setel klep",
    definition:
      "Menyetel celah antara klep dan pengungkitnya supaya katup yang membuka dan menutup saluran udara-bensin dan gas buang bekerja pada waktu yang tepat.",
    category: "gejala_dan_istilah",
    related_components: ["Klep", "Kepala silinder"],
    categoryLabel: "Servis",
    short: "Menyetel celah klep supaya katup membuka dan menutup tepat waktu.",
    analogy:
      "Seperti menyetel celah pintu supaya menutup rapat tetapi tidak macet saat dibuka.",
    how: "Klep membuka untuk memasukkan campuran dan mengeluarkan gas buang, lalu menutup rapat saat pembakaran. Celahnya perlu tepat sesuai buku manual. Terlalu rapat membuat klep tidak menutup sempurna, terlalu longgar membuat bunyi berisik dan tenaga turun. Celah bisa berubah karena pemakaian sehingga perlu diperiksa berkala.",
    signs: [
      "Bunyi tik-tik halus dari kepala mesin, terutama saat mesin dingin",
      "Tenaga terasa turun dan mesin terasa kasar",
      "Susah hidup atau idle kurang halus",
      "Sudah mencapai jadwal setel klep di buku manual",
    ],
    ignored:
      "Celah yang terlalu rapat bisa membuat klep terlalu panas dan rusak. Celah yang terlalu longgar membuat tenaga turun dan komponen aus lebih cepat.",
    diy: "bengkel",
    diyWhy:
      "Penyetelan butuh pembongkaran penutup mesin dan ukuran celah yang presisi. Tidak untuk dikerjakan sendiri.",
    ask: [
      "Apakah motor saya sudah waktunya setel klep menurut buku manual?",
      "Celah klep saya saat diukur sesuai anjuran?",
    ],
    related: ["tune-up", "servis-rutin", "ngelitik"],
  },
  {
    id: "laher",
    term: "Laher (bearing)",
    definition:
      "Nama sehari-hari untuk bantalan (bearing): komponen berisi bola atau rol kecil yang membuat bagian yang berputar bergerak halus, seperti pada roda, setang, dan mesin.",
    category: "gejala_dan_istilah",
    related_components: ["Roda", "Setang", "As roda"],
    categoryLabel: "Istilah",
    short: "Bantalan berisi bola kecil yang membuat bagian berputar bergerak halus.",
    analogy:
      "Seperti bola-bola kecil di bawah meja putar: karena bola itu, meja berputar ringan, dan tanpa bola akan seret dan berbunyi.",
    how: "Laher mengurangi gesekan antara bagian yang berputar dan bagian yang diam. Seiring waktu atau karena kemasukan air dan debu, bola dan jalurnya aus sehingga muncul dengung, getaran, atau kelonggaran. Laher ada di banyak tempat: roda depan dan belakang, setang, dan di dalam mesin.",
    signs: [
      "Dengung menderu yang berubah mengikuti laju",
      "Roda atau setang terasa longgar atau seret",
      "Getaran halus di setang atau pijakan",
    ],
    ignored:
      "Laher yang aus makin longgar dan merusak komponen di sekitarnya, bahkan roda bisa goyang.",
    diy: "bengkel",
    diyWhy:
      "Mengecek dan mengganti laher butuh alat khusus agar komponennya tidak rusak. Kamu cukup mencatat bunyinya dan di bagian mana terasa.",
    ask: [
      "Laher mana yang aus? Roda depan, belakang, atau setang?",
      "Perlu diganti sepasang atau satu saja?",
    ],
    related: ["nggerung", "oblak", "ban-dan-tekanan-angin"],
  },
];
