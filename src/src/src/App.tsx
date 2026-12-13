import React, { useState, useEffect, useMemo, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Sparkles,
  Heart,
  Play,
  Pause,
  Music,
  X,
  ChevronDown,
  Flame,
  PartyPopper,
  RotateCcw,
  Star,
  Gift,
  Unlock,
  Check,
  Edit3,
  Award,
  Mail,
  MailOpen,
  Wand2,
  Plus,
  CheckCircle2,
  Circle,
  Lock,
  Download
} from 'lucide-react';

// ============================================================================
// TYPES & INTERFACES
// ============================================================================

interface ReasonItem {
  id: number;
  title: string;
  desc: string;
  tag: string;
}

interface WishItem {
  id: string;
  text: string;
  color: string;
  createdAt: string;
}

interface QuizQuestion {
  id: number;
  question: string;
  options: string[];
  correctIndex: number;
  anyCorrect?: boolean;
  funNote: string;
}

interface TimelineMilestone {
  id: number;
  date: string;
  title: string;
  description: string;
  emoji: string;
}

interface OpenWhenLetter {
  id: string;
  label: string;
  mood: string;
  sealColor: string;
  title: string;
  message: string;
  ps: string;
}

interface TarotFortune {
  title: string;
  arcana: string;
  mantra: string;
  luckyColor: string;
  luckyHex: string;
  prediction: string;
}

interface BucketItem {
  id: string;
  text: string;
  completed: boolean;
}

// ============================================================================
// DATA CONTENT
// ============================================================================

// 21 Reasons Why You're Awesome (Expanded, warm & playful bestie tone)
const REASONS_21: ReasonItem[] = [
  {
    id: 1,
    title: "Pendengar yang Baik",
    desc: "Mantap kawannn, terima kasih sudah menjadi pendengar yang baik buat segala ceritaku yang kadang muter-muter nggak jelas ujungnya. Kamu nggak pernah nge-judge dan selalu kasih ruang aman. Tapi ada bagusnya klo kamu juga lebih mengandalkan diriku mwehehehehe, jangan dipendem sendiri terus ya!",
    tag: "Empathy"
  },
  {
    id: 2,
    title: "Bisa Menangani Semua Topik Gw",
    desc: "Walaupun beda kesukaan, tetap mau ngederin gw ngomong vtuber mwehehehehe! Dari lore yang panjang lebar sampai klip random yang menurutku lucu banget, kamu tetap nyimak dan nanggepin dengan antusias. Effort kamu buat ngertiin duniaku itu beneran berharga banget.",
    tag: "Best Vibe"
  },
  {
    id: 3,
    title: "Energik Mantap",
    desc: "Sangat penuh energii, jadi bisa ngebuat suasana menjadi pink pink gitu! Setiap kali ketemu atau ngobrol sama kamu, aura canggung atau capek langsung ilang. Kamu punya kemampuan ajaib bikin hari yang tadinya abu-abu berubah jadi cerah dan penuh tawa.",
    tag: "Pink Energy"
  },
  {
    id: 4,
    title: "Selalu Ada Kalau Aku Lagi Down",
    desc: "Di hari hari beratku, kmu orang pertama yang selalu peka bahkan sebelum aku sempat cerita panjang lebar. Cuma dari nada chat atau ekspresi aja kamu langsung tahu ada yang nggak beres, terus langsung nemenin biar aku nggak ngerasa sendirian.",
    tag: "Loyalty"
  },
  {
    id: 5,
    title: "Jujur & Apa Adanya",
    desc: "Kamu nggak pernah bermuka dua atau pura-pura manis di depan doang. Kalau aku salah atau lagi ngelantur, nasihatmu selalu jujur, realistis, dan tulus—walaupun kadang bikin aku langsung sadar diri sambil ketawa.",
    tag: "Honesty"
  },
  {
    id: 6,
    title: "Partner Gibah",
    desc: "Enak banget diajak gibah, walaupun gak kenal orang yg digibahin, selalu dukung aku! Nggak perlu konteks panjang lebar, kamu udah langsung satu frekuensi, ikut emosi, dan kasih komentar paling valid yang bikin sesi cerita makin seru.",
    tag: "Partner in Crime"
  },
  {
    id: 7,
    title: "Sabar Tingkat Dewa",
    desc: "Sabar banget ngadepin dramaku, telatku, mood-ku yang kadang naik turun kayak roller coaster, dan segala overthinking tengah malamku. Makasih udah nggak pernah capek jadi tempat pulang yang paling tenang.",
    tag: "Patience"
  },
  {
    id: 8,
    title: "Kreatif & Penuh Ide Random",
    desc: "Selalu punya ide seru dan spontan yang bikin hari-hari biasa berubah jadi kenangan yang nggak bakal terlupakan. Bareng kamu, hal receh sekalipun bisa jadi petualangan kecil yang bikin kangen.",
    tag: "Spark"
  },
  {
    id: 9,
    title: "Hati yang Lembut & Tulus",
    desc: "Di balik energimu yang ceria dan heboh, kamu punya hati yang super lembut dan peduli sama hal-hal kecil. Perhatianmu bikin orang-orang di sekitarmu ngerasa sangat dihargai dan disayang.",
    tag: "Kindness"
  },
  {
    id: 10,
    title: "Support System Nomor Satu",
    desc: "Kamu selalu ngerayain pencapaian kecilku seolah-olah itu kemenangan terbesar di dunia. Setiap langkah maju yang kuambil selalu dapet tepuk tangan paling meriah dari kamu.",
    tag: "Cheerleader"
  },
  {
    id: 11,
    title: "Partner Deep Talk Jam 2 Pagi",
    desc: "Obrolan random dari bahas masa depan, ketakutan soal tumbuh dewasa, sampai filosofi hidup pas udah lewat tengah malam bareng kamu selalu jadi terapi terbaik buat isi kepala.",
    tag: "Soulmate"
  },
  {
    id: 12,
    title: "Sangat Sangat Ikonikkk",
    desc: "Selera lu bagus pokoknya! Mau soal outfit, estetika, pilihan lagu, sampai gaya bercanda—semuanya punya ciri khas yang ikonik banget dan cuma kamu yang bisa bawain sekeren itu.",
    tag: "Iconic"
  },
  {
    id: 13,
    title: "Selalu Bisa Diandalkan",
    desc: "Kalau kamu udah bilang 'tenang aja, aman kok', aku tahu aku bisa naruh kepercayaan 100% ke kamu. Kehadiranmu ngasih rasa aman yang susah dicari di tempat lain.",
    tag: "Trust"
  },
  {
    id: 14,
    title: "Kuat & Pantang Menyerah",
    desc: "Cara kamu bangkit setiap kali ngelewatin fase sulit selalu bikin aku kagum. Kamu mungkin nggak sadar, tapi ketangguhanmu sering banget jadi sumber inspirasi buatku.",
    tag: "Strength"
  },
  {
    id: 15,
    title: "Nggak Pernah Pelit Ilmu & Cerita",
    desc: "Kamu selalu tulus berbagi hal-hal baru yang kamu pelajari, rekomendasi seru, atau tips hidup tanpa pernah ngerasa tersaingi. Kamu pengen kita tumbuh bareng-bareng.",
    tag: "Generous"
  },
  {
    id: 16,
    title: "Bikin Nyaman Jadi Diri Sendiri",
    desc: "Bareng kamu, aku nggak perlu pakai topeng, jaim, atau takut kelihatan aneh. Semua sisi konyolku diterima mentah-mentah dan malah diketawain bareng.",
    tag: "Safe Space"
  },
  {
    id: 17,
    title: "Ingatan Tajam Soal Hal Kecil",
    desc: "Kamu sering banget inget detail-detail kecil yang pernah kusebut sekilas beberapa bulan lalu. Hal-hal sederhana kayak gitu nunjukin betapa tulusnya kamu peduli.",
    tag: "Thoughtful"
  },
  {
    id: 18,
    title: "Tawa yang Super Menular",
    desc: "Suara ketawamu itu salah satu suara paling membahagiakan di muka bumi. Sekali kamu ngakak, mustahil banget buat aku nggak ikut ketawa sampai sakit perut.",
    tag: "Laughter"
  },
  {
    id: 19,
    title: "Dewasa di Waktu yang Tepat",
    desc: "Kamu tahu persis kapan waktunya bercanda habis-habisan dan kapan waktunya serius ngasih pelukan serta sudut pandang yang nenangin pikiran.",
    tag: "Wisdom"
  },
  {
    id: 20,
    title: "Keluarga yang Kupilih Sendiri",
    desc: "Persahabatan kita udah lebih dari sekadar teman main—kamu adalah rumah, saudara seperjuangan, dan bagian penting dari perjalanan hidupku.",
    tag: "Family"
  },
  {
    id: 21,
    title: "Karena Kamu Adalah Kamu!",
    desc: "Di usia ke-21 pada 19 Desember 2026 ini, dunia jauh lebih berwarna, hangat, dan menyenangkan cuma karena ada kamu di dalamnya. Jangan pernah berubah jadi orang lain ya!",
    tag: "21st Magic"
  }
];

// Quiz 1: How Well Do You Know Me? (Custom Q1 & Q2 + 2 fun extra questions)
const QUIZ_KNOW_ME: QuizQuestion[] = [
  {
    id: 1,
    question: "Apa minuman kesukaan kita?",
    options: [
      "Es Kopi Susu Gula Aren / Matcha Latte andalan nongkrong",
      "Minuman manis dingin apa aja yang penting ada es batunya",
      "Teh tarik / boba / cokelat dingin pas lagi pengen jajan",
      "Semua minuman enak asalkan diminumnya bareng kamu mwehehe"
    ],
    correctIndex: -1,
    anyCorrect: true,
    funNote: "Jawabannya tetap disamakan! Mau kopi, matcha, teh, atau minuman manis apa pun, semuanya otomatis jadi minuman favorit kalau diminum sambil ngobrol ngalor-ngidul bareng kamu!"
  },
  {
    id: 2,
    question: "Hal pertama yang kita lakukan sebelum ujian?",
    options: [
      "Panik berjamaah sambil nanya 'Eh lu udah belajar bab ini belom?!'",
      "Kebut SKS 5 menit sebelum bel masuk sambil komat-kamit baca catatan",
      "Berdoa khusyuk minta keajaiban turun dari langit + ngelawak biar nggak tegang",
      "Saling tatap pasrah terus bilang 'Udah yang penting yakin dan bismillah aja!'"
    ],
    correctIndex: -1,
    anyCorrect: true,
    funNote: "Mwehehehe valid semua! Ritual wajib sebelum ujian kita memang campuran antara panik mendadak, SKS kilat, dan ketawa nutupin deg-degan!"
  },
  {
    id: 3,
    question: "Kalau salah satu dari kita mulai cerita topik random (termasuk vtuber atau gibah hangat), reaksi yang terjadi adalah...",
    options: [
      "Langsung nyambung dari A sampai Z walau awalnya nggak paham konteks",
      "Ngedengerin penuh antusias sambil kasih reaksi heboh",
      "Dari satu topik bisa bercabang jadi 15 topik lain sampai lupa waktu",
      "Semua jawaban di atas benar 1000%!"
    ],
    correctIndex: 3,
    funNote: "Telepati obrolan kita emang nggak ada obatnya! Dari bahas hal serius bisa tiba-tiba belok ke hal paling random dalam hitungan detik."
  },
  {
    id: 4,
    question: "Apa arti kata 'OTW' yang sesungguhnya di kamus persahabatan kita?",
    options: [
      "Udah sampai di depan gerbang persis",
      "Baru selesai mandi, masih milih baju, atau baru mau pakai sepatu",
      "Masih rebahan mengumpulkan niat buat bangkit dari kasur",
      "Lagi jalan kok... jalan menuju kamar mandi"
    ],
    correctIndex: 1,
    funNote: "Udah hafal di luar kepala! Kata 'OTW' versi kita adalah kode bahwa dalam 20–30 menit lagi baru beneran berangkat."
  }
];

// Quiz 2: How Well Do You Know Our Friendship?
const QUIZ_FRIENDSHIP: QuizQuestion[] = [
  {
    id: 1,
    question: "Momen apa yang paling berkesan pas kita mulai akrab dari zaman SMK?",
    options: [
      "Saling jaim di awal, terus langsung nyambung gara-gara momen PKL",
      "Diam-diaman sampai lulus tanpa pernah ngobrol",
      "Cuma ketemu pas upacara bendera doang",
      "Nggak pernah satu frekuensi sama sekali"
    ],
    correctIndex: 0,
    funNote: "Betul banget! Dari yang awalnya pura-pura cool pas SMK, akhirnya malah jadi bestie tak terpisahkan!"
  },
  {
    id: 2,
    question: "Kalau rencana nongkrong kita awalnya cuma 'bentar aja ya, 1 jam cukup', realitanya...",
    options: [
      "Beneran pulang tepat 60 menit kemudian",
      "Tahu-tahu udah berjam-jam dan tempat nongkrongnya mau tutup",
      "Batal di menit pertama",
      "Cuma ketemu 5 menit terus bubar"
    ],
    correctIndex: 1,
    funNote: "Klasik! Topik dari A sampai Z nggak pernah habis kalau udah ketemu kamu."
  },
  {
    id: 3,
    question: "Apa kekuatan super persahabatan kita sampai usia ke-21 ini?",
    options: [
      "Selalu satu frekuensi walau kesukaan beda, plus telepati inside jokes!",
      "Jarang ketawa kalau lagi bareng",
      "Selalu kaku kalau ngobrol",
      "Cepat bosan satu sama lain"
    ],
    correctIndex: 0,
    funNote: "100% akurat! Semoga telepati dan kekompakan ini awet terus sampai tua nanti."
  }
];

// Expanded Friendship Timeline
const INITIAL_TIMELINE: TimelineMilestone[] = [
  {
    id: 1,
    date: "Masa SMK & PKL",
    title: "Chapter 1: Keknya perkara PKL kita mulai deket gak sih?",
    description:
      "Aku inget banget dulu pas SMK sangat pura pura cool, pasang mode kalem dan jaga image biar kelihatan tenang. Tapi kamu yang punya energi super cerah dan ramah bisa adopt aku mantap deh! Dari yang awalnya cuma ngobrol seperlunya, gara-gara momen PKL kita malah jadi makin akrab, sering tukar cerita, dan akhirnya nggak terpisahkan sampai sekarang.",
    emoji: "🌸"
  },
  {
    id: 2,
    date: "Frekuensi yang Ajaib",
    title: "Chapter 2: Padahal Kesukaan Kita agak Beda Tapi Masih Nyambung Yak?",
    description:
      "Topik random dari A sampai Z, tetap nyambung pas banget dan inside jokes yang cuman kita yang paham! Walaupun hobi atau tontonan kita kadang beda jalur, anehnya obrolan kita nggak pernah kehabisan bahan. Dari ngebahas vtuber, gibah seru, sampai ketawa ngakak cuma gara-gara satu kata kode—semuanya kerasa alami dan nyaman banget.",
    emoji: "✨"
  },
  {
    id: 3,
    date: "Tumbuh Dewasa Bersama",
    title: "Chapter 3: Saling Menguatkan di Hari-Hari Berat",
    description:
      "Seiring bertambahnya umur, tantangan hidup juga makin beragam. Tapi setiap kali salah satu dari kita lagi capek, down, atau ngerasa kewalahan sama keadaan, kita selalu punya satu sama lain buat tempat bersandar. Makasih udah selalu jadi pendengar terbaik dan support system paling tulus di setiap fase sulit.",
    emoji: "🌷"
  },
  {
    id: 4,
    date: "19 Desember 2026",
    title: "Chapter 21: Happy 21st Birthday, Bestie!",
    description:
      "Dan tibalah kita di hari spesial ini—19 Desember 2026, di mana kamu resmi menginjak usia 21 tahun! Babak baru yang penuh mimpi besar, peluang emas, tawa yang lebih lebar, dan kebahagiaan yang melimpah sudah menunggumu di depan sana. Apa pun yang terjadi ke depannya, ingat bahwa sahabatmu ini bakal selalu ada di barisan paling depan buat ngedukung kamu!",
    emoji: "🎂"
  }
];

// Expanded Open When Envelopes
const OPEN_WHEN_LETTERS: OpenWhenLetter[] = [
  {
    id: "sad",
    label: "Open when you're sad",
    mood: "Lagi Sedih / Capek",
    sealColor: "#F48FB1",
    title: "Peluk Jauh Buat Kamu yang Lagi Capek 🤍",
    message:
      "Hei, kalau kamu lagi buka amplop ini, berarti harimu lagi berat atau hatimu lagi penuh ya? Tarik napas pelan-pelan dulu, hembuskan, dan izinin dirimu buat istirahat sejenak. Kamu nggak harus selalu kelihatan kuat atau ceria setiap detik. Ingat pesanku: jangan semuanya dipendem sendiri terus ya! Ada bagusnya kalau kamu lebih sering ngandelin diriku juga mwehehehe. Kabarin aku kapan aja kamu butuh telinga buat dengerin curhatmu tanpa syarat.",
    ps: "P.S. Jangan lupa minum air putih, tarik selimut kalau capek, dan ayo ketemu jajan manis kalau kamu udah siap!"
  },
  {
    id: "miss",
    label: "Open when you miss me",
    mood: "Lagi Kangen Bestie",
    sealColor: "#CE93D8",
    title: "Aku Juga Kangen Kamu Banget! 🌸",
    message:
      "Ciee lagi kangen sama sahabat paling ikonik ini ya? Tenang aja, sesibuk apa pun jadwal kita di usia 21 ini, kamu selalu punya tempat spesial yang nggak tergantikan di hidupku. Coba buka lagi galeri foto-foto kita dari zaman SMK, inget-inget betapa konyolnya kita dulu, terus langsung chat aku sekarang juga—ayo agendakan nongkrong dan ngobrol dari A sampai Z lagi!",
    ps: "P.S. Traktiran kopi atau matcha favorit menanti di pertemuan kita berikutnya!"
  },
  {
    id: "motivation",
    label: "Open when you need motivation",
    mood: "Butuh Semangat",
    sealColor: "#FFAB91",
    title: "Kamu Jauh Lebih Hebat dari yang Kamu Kira ✨",
    message:
      "Lagi ragu sama kemampuan dirimu sendiri? Coba berhenti sebentar dan lihat seberapa jauh kamu udah melangkah sejak masa SMK dulu sampai akhirnya berdiri di usia 21 hari ini. Semua rintangan yang dulu kamu kira mustahil dilewati ternyata berhasil kamu taklukkan! Kamu punya energi luar biasa, hati yang tulus, dan selera hidup yang keren. Jangan takut melangkah—aku selalu percaya 100% sama kamu!",
    ps: "P.S. Fans nomor satumu selalu siap kasih tepuk tangan paling meriah!"
  },
  {
    id: "sleep",
    label: "Open when you can't sleep",
    mood: "Susah Tidur / Overthinking",
    sealColor: "#90CAF9",
    title: "Tutup Matamu, Biarkan Semesta Bekerja 🌙",
    message:
      "Sudah larut malam, isi kepalamu pasti lagi muter-muter mikirin banyak hal ya? Simpan dulu semua kekhawatiran tentang besok di laci pikiranmu. Kamu nggak harus menyelesaikan semua teka-teki masa depan malam ini juga. Putar lagu 'Night Changes' di pojok kanan atas, pejamkan mata, dan bayangkan tepian danau pink berbintang yang tenang. Besok adalah hari baru yang penuh keajaiban buat kamu.",
    ps: "P.S. Selamat tidur, mimpi indah ya sahabat terbaikku."
  },
  {
    id: "laugh",
    label: "Open when you want to laugh",
    mood: "Butuh Ketawa",
    sealColor: "#F48FB1",
    title: "Peringatan: Mode Ngakak Aktif! 😂",
    message:
      "Inget nggak waktu dulu aku pura-pura cool pas SMK terus ujung-ujungnya malah ketawa ngakak gara-gara tingkah random kita? Atau inget betapa seringnya kita gibahin hal-hal nggak penting padahal kenal orangnya aja nggak? Kalau hidup hari ini kerasa terlalu kaku dan serius, inget aja kalau kita berdua punya segudang inside jokes absurd yang selalu sukses bikin sakit perut!",
    ps: "P.S. Kirim stiker paling aneh di chat kita sekarang juga!"
  }
];

// 21st Year Tarot / Fortune Pool
const FORTUNES_21: TarotFortune[] = [
  {
    title: "The Star of Pink Dawn",
    arcana: "XXI • The 21st Chapter",
    mantra: "“Segala hal indah sedang berjalan mendekat ke arahku.”",
    luckyColor: "Sakura Blush Pink",
    luckyHex: "#F48FB1",
    prediction: "Tahun ke-21 ini akan membawa kejutan manis dalam karier, studi, dan hubungan. Sebuah mimpi yang diam-diam kamu simpan sejak lama akan mulai menunjukkan tanda-tanda nyata di pertengahan tahun!"
  },
  {
    title: "The Empress of Serene Lakes",
    arcana: "III • Abundance & Grace",
    mantra: "“Aku layak menerima cinta, ketenangan, dan kebahagiaan berlimpah.”",
    luckyColor: "Lavender Mist",
    luckyHex: "#CE93D8",
    prediction: "Kamu akan dikelilingi oleh orang-orang tulus yang mendukung pertumbuhanmu. Intuisi hatimu sangat tajam di usia 21—percayai kata hatimu dalam mengambil keputusan besar."
  },
  {
    title: "The Cosmic Dreamer",
    arcana: "XVII • Boundless Adventure",
    mantra: "“Keberanianku membuka pintu-pintu keajaiban baru.”",
    luckyColor: "Rose Gold Sparkle",
    luckyHex: "#F8BBD0",
    prediction: "Perjalanan baru dan pengalaman seru menantimu! Kamu akan menemukan versi dirimu yang lebih percaya diri, bersinar, dan tak terhentikan sepanjang tahun ke-21."
  },
  {
    title: "The Sunlit Blossom",
    arcana: "XIX • Pure Radiance",
    mantra: "“Kebaikanku kembali padaku berkali-kali lipat.”",
    luckyColor: "Peach Sorbet",
    luckyHex: "#FFCCBC",
    prediction: "Energi positifmu akan menarik peluang tak terduga. Hari-harimu di usia 21 akan dipenuhi tawa hangat, kesehatan yang prima, dan pencapaian yang bikin kamu bangga."
  }
];

// Default 21 Before 22 Bucket List
const DEFAULT_BUCKET_LIST: BucketItem[] = [
  { id: "b1", text: "Nonton sunset atau stargazing bareng di tempat cantik", completed: false },
  { id: "b2", text: "Solo date ke kafe estetik & baca buku favorit", completed: false },
  { id: "b3", text: "Belajar satu skill atau hobi baru yang selama ini ditunda", completed: false },
  { id: "b4", text: "Road trip / staycation seru bareng bestie", completed: false },
  { id: "b5", text: "Beli self-reward dari hasil kerja keras sendiri", completed: false },
  { id: "b6", text: "Photobooth lucu dengan gaya paling heboh", completed: false },
  { id: "b7", text: "Mencoba resep masakan atau baking kue dari nol", completed: false },
  { id: "b8", text: "Menulis jurnal rasa syukur setiap minggu", completed: false },
  { id: "b9", text: "Datang ke konser atau festival musik impian", completed: false },
  { id: "b10", text: "Piknik sore bernuansa pink pastel di taman", completed: false },
  { id: "b11", text: "Berani bilang 'tidak' pada hal yang menguras energi", completed: false },
  { id: "b12", text: "Menabung untuk dana impian masa depan", completed: false },
  { id: "b13", text: "Nonton maraton film klasik sampai pagi", completed: false },
  { id: "b14", text: "Coba olahraga atau kelas kebugaran baru", completed: false },
  { id: "b15", text: "Decluttering kamar & bikin sudut kamar makin cozy", completed: false },
  { id: "b16", text: "Kirim kartu pos atau surat tulisan tangan", completed: false },
  { id: "b17", text: "Eksplorasi kuliner malam yang belum pernah dicoba", completed: false },
  { id: "b18", text: "Membaca minimal 5 buku inspiratif sebelum usia 22", completed: false },
  { id: "b19", text: "Melakukan kebaikan anonim untuk orang asing", completed: false },
  { id: "b20", text: "Merayakan setiap kemenangan kecil tanpa merasa bersalah", completed: false },
  { id: "b21", text: "Membuka Time Capsule ini tepat di 19 Desember 2027!", completed: false }
];

// ============================================================================
// CONFETTI PARTICLE OVERLAY COMPONENT
// ============================================================================

interface ConfettiBurstProps {
  active: boolean;
  onComplete?: () => void;
}

const ConfettiBurst: React.FC<ConfettiBurstProps> = ({ active, onComplete }) => {
  const particles = useMemo(() => {
    const colors = ['#F48FB1', '#EC407A', '#CE93D8', '#FFCC80', '#FFF59D', '#F8BBD0', '#80DEEA'];
    return Array.from({ length: 75 }).map((_, i) => ({
      id: i,
      x: (Math.random() - 0.5) * 900,
      y: -Math.random() * 550 - 120,
      rotate: Math.random() * 720 - 360,
      scale: Math.random() * 0.7 + 0.5,
      color: colors[i % colors.length],
      shape: i % 3 === 0 ? 'rounded-full' : i % 3 === 1 ? 'rounded-sm' : 'rotate-45',
      delay: Math.random() * 0.15
    }));
  }, [active]);

  useEffect(() => {
    if (active && onComplete) {
      const timer = setTimeout(onComplete, 3200);
      return () => clearTimeout(timer);
    }
  }, [active, onComplete]);

  if (!active) return null;

  return (
    <div className="fixed inset-0 pointer-events-none z-50 flex items-center justify-center overflow-hidden">
      {particles.map((p) => (
        <motion.div
          key={p.id}
          initial={{ x: 0, y: 80, opacity: 1, scale: 0, rotate: 0 }}
          animate={{
            x: p.x,
            y: [80, p.y, 700],
            opacity: [1, 1, 0],
            scale: p.scale,
            rotate: p.rotate
          }}
          transition={{
            duration: 2.8,
            delay: p.delay,
            ease: [0.16, 1, 0.3, 1]
          }}
          style={{ backgroundColor: p.color }}
          className={`absolute w-3.5 h-3.5 shadow-sm ${p.shape}`}
        />
      ))}
    </div>
  );
};

// ============================================================================
// FLOATING MUSIC PLAYER ("Night Changes — One Direction")
// ============================================================================

const MusicPlayerWidget: React.FC = () => {
  const [isPlaying, setIsPlaying] = useState(false);
  const [showYoutubeModal, setShowYoutubeModal] = useState(false);
  const [audioMode, setAudioMode] = useState<'melody' | 'youtube'>('melody');
  const audioCtxRef = useRef<AudioContext | null>(null);
  const intervalRef = useRef<number | null>(null);

  // Gentle acoustic piano-like Web Audio API arrangement inspired by "Night Changes"
  // Ensures instant, reliable, 100% playable audio on click without CORS/broken MP3 links,
  // plus an option to open the official YouTube track player right inside the widget.
  const startGentleMelody = () => {
    try {
      const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      if (!audioCtxRef.current) {
        audioCtxRef.current = new AudioCtx();
      }
      const ctx = audioCtxRef.current;
      if (ctx.state === 'suspended') {
        ctx.resume();
      }

      // Warm dreamy chord progression & melody notes (in Hz)
      const sequence = [
        { notes: [329.63, 415.30, 493.88], melody: 659.25, dur: 0.75 }, // E maj
        { notes: [329.63, 415.30, 493.88], melody: 622.25, dur: 0.75 },
        { notes: [277.18, 329.63, 415.30], melody: 554.37, dur: 0.75 }, // C#m
        { notes: [277.18, 329.63, 415.30], melody: 493.88, dur: 0.75 },
        { notes: [220.00, 277.18, 329.63], melody: 440.00, dur: 0.75 }, // A maj
        { notes: [220.00, 277.18, 329.63], melody: 493.88, dur: 0.75 },
        { notes: [246.94, 311.13, 369.99], melody: 554.37, dur: 0.75 }, // B maj
        { notes: [246.94, 311.13, 369.99], melody: 493.88, dur: 0.75 },
      ];

      let step = 0;

      const playStep = () => {
        if (!audioCtxRef.current) return;
        const now = audioCtxRef.current.currentTime;
        const current = sequence[step % sequence.length];

        // Soft pad chord
        current.notes.forEach((freq) => {
          if (!audioCtxRef.current) return;
          const osc = audioCtxRef.current.createOscillator();
          const gain = audioCtxRef.current.createGain();
          osc.type = 'sine';
          osc.frequency.setValueAtTime(freq, now);

          gain.gain.setValueAtTime(0.001, now);
          gain.gain.exponentialRampToValueAtTime(0.035, now + 0.12);
          gain.gain.exponentialRampToValueAtTime(0.0008, now + 1.4);

          osc.connect(gain);
          gain.connect(audioCtxRef.current.destination);
          osc.start(now);
          osc.stop(now + 1.45);
        });

        // Bell/piano melody note
        const mOsc = audioCtxRef.current.createOscillator();
        const mGain = audioCtxRef.current.createGain();
        mOsc.type = 'triangle';
        mOsc.frequency.setValueAtTime(current.melody, now);

        mGain.gain.setValueAtTime(0.001, now);
        mGain.gain.exponentialRampToValueAtTime(0.075, now + 0.05);
        mGain.gain.exponentialRampToValueAtTime(0.0008, now + 1.1);

        mOsc.connect(mGain);
        mGain.connect(audioCtxRef.current.destination);
        mOsc.start(now);
        mOsc.stop(now + 1.15);

        step++;
      };

      playStep();
      intervalRef.current = window.setInterval(playStep, 780);
    } catch (err) {
      console.error("Audio playback error:", err);
    }
  };

  const stopGentleMelody = () => {
    if (intervalRef.current) {
      clearInterval(intervalRef.current);
      intervalRef.current = null;
    }
  };

  const togglePlay = () => {
    if (audioMode === 'youtube') {
      setShowYoutubeModal((prev) => !prev);
      setIsPlaying((prev) => !prev);
      return;
    }

    if (isPlaying) {
      stopGentleMelody();
      setIsPlaying(false);
    } else {
      startGentleMelody();
      setIsPlaying(true);
    }
  };

  const switchToYouTube = () => {
    stopGentleMelody();
    setAudioMode('youtube');
    setShowYoutubeModal(true);
    setIsPlaying(true);
  };

  const switchToMelody = () => {
    setShowYoutubeModal(false);
    setAudioMode('melody');
    startGentleMelody();
    setIsPlaying(true);
  };

  useEffect(() => {
    return () => stopGentleMelody();
  }, []);

  return (
    <>
      <motion.div
        initial={{ y: -30, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.4, duration: 0.6 }}
        className="fixed top-4 right-4 z-40 flex flex-col items-end gap-2"
      >
        <div className="flex items-center gap-2.5 bg-white/80 backdrop-blur-md border border-pink-200/80 shadow-lg shadow-pink-200/40 rounded-full px-3.5 py-2 transition-all hover:bg-white/95">
          {/* Play/Pause Button */}
          <button
            onClick={togglePlay}
            aria-label={isPlaying ? "Pause Night Changes" : "Play Night Changes"}
            className="w-9 h-9 rounded-full bg-gradient-to-tr from-pink-500 to-rose-400 text-white flex items-center justify-center shadow-md shadow-pink-300/60 hover:scale-105 active:scale-95 transition-transform cursor-pointer"
          >
            {isPlaying ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4 ml-0.5" />}
          </button>

          {/* Song Info */}
          <div className="flex flex-col pr-1">
            <div className="flex items-center gap-1.5">
              <span className="text-xs font-semibold text-rose-900 tracking-wide">
                Night Changes
              </span>
              {/* Animated Equalizer Bars */}
              <div className="flex items-end gap-0.5 h-3">
                {[0, 1, 2].map((bar) => (
                  <motion.span
                    key={bar}
                    animate={
                      isPlaying
                        ? { height: ['3px', '12px', '5px', '10px', '3px'] }
                        : { height: '3px' }
                    }
                    transition={{
                      repeat: Infinity,
                      duration: 0.9 + bar * 0.2,
                      ease: 'easeInOut'
                    }}
                    className="w-0.5 bg-pink-500 rounded-full"
                  />
                ))}
              </div>
            </div>
            <span className="text-[10px] text-rose-500/90 font-light">
              One Direction • {audioMode === 'melody' ? 'Music Box Mode' : 'Original Track'}
            </span>
          </div>

          {/* Toggle Mode Button */}
          <button
            onClick={audioMode === 'melody' ? switchToYouTube : switchToMelody}
            title={audioMode === 'melody' ? "Putar Video/Audio Asli YouTube" : "Kembali ke Music Box"}
            className="text-[10px] px-2.5 py-1 rounded-full bg-pink-100 hover:bg-pink-200 text-rose-700 font-medium transition-colors cursor-pointer"
          >
            {audioMode === 'melody' ? 'YT Official' : 'Music Box'}
          </button>
        </div>

        {/* Embedded YouTube Mini Player when selected */}
        <AnimatePresence>
          {showYoutubeModal && (
            <motion.div
              initial={{ opacity: 0, scale: 0.9, y: -10 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: -10 }}
              className="w-72 sm:w-80 bg-white/95 backdrop-blur-md rounded-2xl p-2.5 shadow-xl border border-pink-200"
            >
              <div className="flex items-center justify-between mb-1.5 px-1">
                <span className="text-[11px] font-medium text-rose-800 flex items-center gap-1">
                  <Music className="w-3 h-3 text-pink-500" /> Night Changes - One Direction
                </span>
                <button
                  onClick={() => setShowYoutubeModal(false)}
                  className="text-rose-400 hover:text-rose-700 p-0.5 cursor-pointer"
                >
                  <X className="w-3.5 h-3.5" />
                </button>
              </div>
              <div className="aspect-video w-full rounded-xl overflow-hidden bg-pink-50">
                <iframe
                  className="w-full h-full"
                  src="https://www.youtube.com/embed/syFZfO_wfMQ?autoplay=1&rel=0"
                  title="One Direction - Night Changes"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                />
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.div>
    </>
  );
};

// ============================================================================
// SECTION 1: CINEMATIC HERO ("Space Travel + Pink Blossoms & Serene Lake")
// ============================================================================

const HeroSection: React.FC = () => {
  const stars = useMemo(
    () =>
      Array.from({ length: 48 }).map((_, i) => ({
        id: i,
        top: `${Math.random() * 52}%`,
        left: `${Math.random() * 100}%`,
        size: Math.random() * 2.5 + 1,
        delay: Math.random() * 4,
        duration: Math.random() * 2 + 2
      })),
    []
  );

  const petals = useMemo(
    () =>
      Array.from({ length: 18 }).map((_, i) => ({
        id: i,
        left: `${Math.random() * 100}%`,
        delay: Math.random() * 6,
        duration: Math.random() * 6 + 7,
        size: Math.random() * 10 + 8
      })),
    []
  );

  return (
    <section
      id="hero"
      className="relative min-h-screen w-full overflow-hidden flex flex-col items-center justify-center text-center px-4 select-none"
    >
      {/* Cosmic Twilight-to-Pastel Pink Sky Gradient */}
      <div
        className="absolute inset-0 z-0"
        style={{
          background:
            'linear-gradient(180deg, #161028 0%, #2D1B46 24%, #6D3B6E 46%, #D980A6 66%, #FADADD 74%, #F4A6C1 85%, #CE82A8 100%)'
        }}
      />

      {/* Nebula Cosmic Glows */}
      <motion.div
        animate={{ scale: [1, 1.08, 1], opacity: [0.35, 0.55, 0.35] }}
        transition={{ repeat: Infinity, duration: 9, ease: 'easeInOut' }}
        className="absolute top-12 left-1/4 w-96 h-96 rounded-full bg-fuchsia-400/25 blur-3xl pointer-events-none"
      />
      <motion.div
        animate={{ scale: [1, 1.12, 1], opacity: [0.3, 0.5, 0.3] }}
        transition={{ repeat: Infinity, duration: 11, ease: 'easeInOut' }}
        className="absolute top-24 right-1/5 w-80 h-80 rounded-full bg-pink-300/30 blur-3xl pointer-events-none"
      />

      {/* Twinkling Cosmic Stars */}
      <div className="absolute inset-0 pointer-events-none z-0">
        {stars.map((s) => (
          <motion.span
            key={s.id}
            style={{ top: s.top, left: s.left, width: s.size, height: s.size }}
            animate={{ opacity: [0.2, 1, 0.2], scale: [0.8, 1.3, 0.8] }}
            transition={{ repeat: Infinity, duration: s.duration, delay: s.delay }}
            className="absolute rounded-full bg-white shadow-[0_0_8px_#fff]"
          />
        ))}
      </div>

      {/* Shooting Star Animation */}
      <motion.div
        initial={{ x: '-10vw', y: '12vh', opacity: 0 }}
        animate={{ x: '110vw', y: '34vh', opacity: [0, 1, 1, 0] }}
        transition={{ repeat: Infinity, repeatDelay: 7, duration: 2.2, ease: 'easeOut' }}
        className="absolute top-0 left-0 w-28 h-0.5 bg-gradient-to-r from-transparent via-pink-100 to-white rounded-full blur-[0.5px] pointer-events-none"
      />

      {/* Glowing Cosmic Moon & Ringed Planet */}
      <motion.div
        animate={{ y: [0, -10, 0] }}
        transition={{ repeat: Infinity, duration: 7, ease: 'easeInOut' }}
        className="absolute top-16 sm:top-20 right-[12%] sm:right-[18%] pointer-events-none z-0"
      >
        <div className="relative w-20 h-20 sm:w-28 sm:h-28 rounded-full bg-gradient-to-br from-rose-50 via-pink-200 to-fuchsia-300 shadow-[0_0_60px_rgba(255,210,230,0.85)]">
          {/* Planet Ring */}
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-32 sm:w-44 h-6 sm:h-8 border-2 border-pink-100/60 rounded-full -rotate-12" />
        </div>
      </motion.div>

      {/* Distant Pastel Mountains & Pink Cherry Blossom Landscape + Shimmering Lake */}
      <div className="absolute inset-x-0 bottom-0 h-[44vh] pointer-events-none z-0">
        <svg
          viewBox="0 0 1440 420"
          preserveAspectRatio="none"
          className="w-full h-full"
        >
          <defs>
            <linearGradient id="mountainGrad" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#9C528B" stopOpacity="0.7" />
              <stop offset="100%" stopColor="#F49AC2" stopOpacity="0.95" />
            </linearGradient>
            <linearGradient id="lakeGrad" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#FADADD" />
              <stop offset="45%" stopColor="#F7A8C4" />
              <stop offset="100%" stopColor="#C875A0" />
            </linearGradient>
            <radialGradient id="blossomGlow" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="#FFE4EC" />
              <stop offset="65%" stopColor="#F48FB1" />
              <stop offset="100%" stopColor="#EC407A" />
            </radialGradient>
          </defs>

          {/* Silhouette Mountain Range */}
          <path
            d="M0,180 Q220,90 460,165 T920,145 T1440,175 L1440,240 L0,240 Z"
            fill="url(#mountainGrad)"
          />

          {/* Shimmering Pink Lake */}
          <rect x="0" y="215" width="1440" height="205" fill="url(#lakeGrad)" />

          {/* Lake Moon Reflection Ripples */}
          <ellipse cx="1120" cy="255" rx="65" ry="7" fill="#FFF0F5" opacity="0.55" />
          <ellipse cx="1115" cy="285" rx="95" ry="9" fill="#FFF0F5" opacity="0.4" />
          <ellipse cx="1125" cy="325" rx="120" ry="11" fill="#FFF0F5" opacity="0.28" />
          <ellipse cx="720" cy="300" rx="220" ry="10" fill="#FFE4EC" opacity="0.25" />

          {/* Left Pink Cherry Blossom Meadow & Tree */}
          <path d="M0,220 Q180,190 360,235 L0,275 Z" fill="#E57399" />
          <path d="M65,245 Q75,180 55,140" stroke="#5D2E46" strokeWidth="7" fill="none" strokeLinecap="round" />
          <circle cx="55" cy="130" r="52" fill="url(#blossomGlow)" opacity="0.92" />
          <circle cx="98" cy="145" r="42" fill="#F8BBD0" opacity="0.9" />
          <circle cx="22" cy="152" r="38" fill="#F48FB1" opacity="0.88" />

          {/* Right Pink Cherry Blossom Meadow & Tree */}
          <path d="M1440,220 Q1240,190 1060,235 L1440,275 Z" fill="#E57399" />
          <path d="M1365,245 Q1355,175 1378,135" stroke="#5D2E46" strokeWidth="7" fill="none" strokeLinecap="round" />
          <circle cx="1378" cy="128" r="55" fill="url(#blossomGlow)" opacity="0.92" />
          <circle cx="1332" cy="146" r="44" fill="#F8BBD0" opacity="0.9" />
          <circle cx="1412" cy="154" r="38" fill="#F48FB1" opacity="0.88" />

          {/* Foreground Pink Flower Clusters */}
          <circle cx="150" cy="242" r="14" fill="#FFCDD2" />
          <circle cx="172" cy="245" r="11" fill="#F8BBD0" />
          <circle cx="1270" cy="242" r="15" fill="#FFCDD2" />
          <circle cx="1245" cy="246" r="11" fill="#F8BBD0" />
        </svg>
      </div>

      {/* Floating Sakura Petals */}
      <div className="absolute inset-0 pointer-events-none z-10 overflow-hidden">
        {petals.map((p) => (
          <motion.div
            key={p.id}
            style={{ left: p.left, width: p.size, height: p.size * 0.7 }}
            initial={{ y: -30, opacity: 0, rotate: 0 }}
            animate={{
              y: ['0vh', '105vh'],
              x: [0, 35, -25, 20],
              opacity: [0, 0.9, 0.9, 0],
              rotate: [0, 180, 360]
            }}
            transition={{
              repeat: Infinity,
              duration: p.duration,
              delay: p.delay,
              ease: 'linear'
            }}
            className="absolute top-0 rounded-tl-full rounded-br-full bg-gradient-to-br from-pink-100 to-pink-300 shadow-sm"
          />
        ))}
      </div>

      {/* Main Cinematic Hero Content */}
      <motion.div
        initial={{ opacity: 0, y: 28 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1.1, ease: 'easeOut' }}
        className="relative z-20 max-w-4xl mx-auto flex flex-col items-center px-4 -mt-12 sm:-mt-16"
      >
        {/* Date Pill */}
        <motion.div
          initial={{ scale: 0.9, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ delay: 0.3, duration: 0.7 }}
          className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/20 backdrop-blur-md border border-pink-100/40 text-pink-50 text-xs sm:text-sm tracking-[0.2em] uppercase mb-5 shadow-lg"
        >
          <Sparkles className="w-3.5 h-3.5 text-pink-200" />
          <span>19 Desember 2026 • Chapter 21</span>
          <Sparkles className="w-3.5 h-3.5 text-pink-200" />
        </motion.div>

        {/* Big Celebratory Heading in Instrument Serif Italic */}
        <h1 className="font-serif italic text-5xl sm:text-7xl md:text-8xl text-white drop-shadow-[0_6px_28px_rgba(236,64,122,0.55)] leading-[1.05] mb-4">
          Happy 21st Birthday!
        </h1>

        {/* Poetic Space & Pink Lake Subtitle */}
        <p className="font-sans font-light text-pink-50/95 text-base sm:text-xl max-w-2xl leading-relaxed mb-6 drop-shadow">
          Melintasi ribuan bintang menuju tepian danau bunga sakura berwarna pink yang tenang—selamat merayakan 21 tahun kehadiranmu yang selalu membawa energi hangat, tawa, dan warna paling indah di semesta ini.
        </p>

        {/* Signature Badge: From: Your BestFriend */}
        <motion.div
          whileHover={{ scale: 1.04 }}
          className="px-7 py-3 rounded-2xl bg-white/25 backdrop-blur-md border border-white/40 shadow-xl mb-10"
        >
          <p className="font-serif italic text-2xl sm:text-3xl text-white tracking-wide flex items-center gap-2.5">
            <Heart className="w-5 h-5 text-pink-200 fill-pink-200 animate-pulse" />
            <span>From: Your BestFriend</span>
            <Heart className="w-5 h-5 text-pink-200 fill-pink-200 animate-pulse" />
          </p>
        </motion.div>

        {/* Scroll Down CTA */}
        <motion.a
          href="#celebration"
          animate={{ y: [0, 8, 0] }}
          transition={{ repeat: Infinity, duration: 2 }}
          className="inline-flex flex-col items-center gap-1.5 text-rose-950/90 bg-white/75 hover:bg-white backdrop-blur-md px-6 py-3 rounded-full text-sm font-normal shadow-lg shadow-pink-500/20 transition-all cursor-pointer"
        >
          <span>Mulai Perayaan & Tiup Lilin</span>
          <ChevronDown className="w-4 h-4 text-pink-600" />
        </motion.a>
      </motion.div>
    </section>
  );
};

// ============================================================================
// SECTION 2: INTERACTIVE CAKE, 21 REASONS, WISH JAR & MINI GIFT BOX
// ============================================================================

const CelebrationSection: React.FC<{ triggerConfetti: () => void }> = ({ triggerConfetti }) => {
  // 1. Candle Blow State
  const [candleLit, setCandleLit] = useState(true);
  const [showSmoke, setShowSmoke] = useState(false);

  const handleBlowCandle = () => {
    if (!candleLit) return;
    setCandleLit(false);
    setShowSmoke(true);
    triggerConfetti();
    setTimeout(() => setShowSmoke(false), 2400);
  };

  const handleRelight = () => {
    setCandleLit(true);
    setShowSmoke(false);
  };

  // 2. 21 Reasons Flip State
  const [flippedIds, setFlippedIds] = useState<number[]>([1]);
  const toggleReason = (id: number) => {
    setFlippedIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  // 3. Wish Jar State (persisted in localStorage)
  const [wishInput, setWishInput] = useState('');
  const [wishes, setWishes] = useState<WishItem[]>(() => {
    try {
      const saved = localStorage.getItem('bday21_wishes');
      return saved
        ? JSON.parse(saved)
        : [
            {
              id: 'w1',
              text: 'Semoga di usia 21 selalu dikelilingi kebahagiaan & kesehatan!',
              color: '#F48FB1',
              createdAt: '19 Des 2026'
            }
          ];
    } catch {
      return [];
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem('bday21_wishes', JSON.stringify(wishes));
    } catch {
      // ignore storage quota
    }
  }, [wishes]);

  const handleAddWish = (e: React.FormEvent) => {
    e.preventDefault();
    if (!wishInput.trim()) return;
    const starColors = ['#F48FB1', '#CE93D8', '#FFAB91', '#F8BBD0', '#81D4FA'];
    const newWish: WishItem = {
      id: Date.now().toString(),
      text: wishInput.trim(),
      color: starColors[wishes.length % starColors.length],
      createdAt: '19 Des 2026'
    };
    setWishes((prev) => [newWish, ...prev]);
    setWishInput('');
    triggerConfetti();
  };

  // 4. Mini Gift Box State
  const [giftOpened, setGiftOpened] = useState(false);

  const handleOpenGift = () => {
    if (!giftOpened) {
      setGiftOpened(true);
      triggerConfetti();
    }
  };

  return (
    <section
      id="celebration"
      className="relative py-24 px-4 sm:px-8 max-w-6xl mx-auto space-y-28"
    >
      {/* --------------------------------------------------------------------
          PART 1: INTERACTIVE SVG BIRTHDAY CAKE & BLOW THE CANDLE
      -------------------------------------------------------------------- */}
      <div className="flex flex-col items-center text-center">
        <span className="text-xs uppercase tracking-[0.25em] text-pink-500 font-normal mb-2">
          Make A Wish • Age 21
        </span>
        <h2 className="font-serif italic text-4xl sm:text-6xl text-rose-950 mb-3">
          Tiup Lilin Ulang Tahunmu
        </h2>
        <p className="font-light text-rose-800/80 max-w-lg mb-10">
          Pejamkan mata, ucapkan harapan terbaikmu di usia 21, lalu klik lilinnya untuk meniupnya!
        </p>

        {/* Cake Card Container */}
        <div className="relative bg-white/75 backdrop-blur-md border border-pink-200/80 rounded-3xl p-8 sm:p-12 shadow-xl shadow-pink-200/40 max-w-xl w-full flex flex-col items-center">
          {/* Interactive SVG Cake */}
          <div
            onClick={handleBlowCandle}
            role="button"
            tabIndex={0}
            onKeyDown={(e) => e.key === 'Enter' && handleBlowCandle()}
            aria-label="Klik untuk meniup lilin ulang tahun"
            className="relative cursor-pointer group select-none"
          >
            <svg
              viewBox="0 0 320 290"
              className="w-64 sm:w-80 h-auto drop-shadow-md transition-transform duration-300 group-hover:scale-[1.02]"
            >
              {/* Plate */}
              <ellipse cx="160" cy="262" rx="140" ry="18" fill="#FCE4EC" stroke="#F48FB1" strokeWidth="2" />
              <ellipse cx="160" cy="259" rx="115" ry="12" fill="#FFF0F5" />

              {/* Bottom Tier */}
              <rect x="65" y="185" width="190" height="72" rx="16" fill="#F8BBD0" />
              <path
                d="M65,202 Q88,218 112,202 T160,202 T208,202 T255,202 L255,185 L65,185 Z"
                fill="#FFF0F5"
              />
              {/* Bottom Tier Pearls */}
              {[82, 108, 134, 160, 186, 212, 238].map((cx, idx) => (
                <circle key={idx} cx={cx} cy="245" r="5" fill="#EC407A" opacity="0.7" />
              ))}

              {/* Top Tier */}
              <rect x="95" y="122" width="130" height="65" rx="14" fill="#F48FB1" />
              <path
                d="M95,138 Q116,154 138,138 T182,138 T225,138 L225,122 L95,122 Z"
                fill="#FFFFFF"
              />
              {/* Cute Hearts on Top Tier */}
              <circle cx="125" cy="164" r="4.5" fill="#FFF0F5" />
              <circle cx="160" cy="164" r="4.5" fill="#FFF0F5" />
              <circle cx="195" cy="164" r="4.5" fill="#FFF0F5" />

              {/* Candle "21" */}
              <rect x="152" y="74" width="16" height="48" rx="5" fill="#FFF8E1" stroke="#F48FB1" strokeWidth="2" />
              <path d="M152,86 L168,94 M152,100 L168,108" stroke="#F48FB1" strokeWidth="2.5" />
              {/* Wick */}
              <line x1="160" y1="64" x2="160" y2="74" stroke="#5D4037" strokeWidth="2.5" strokeLinecap="round" />

              {/* Animated Flame when Lit */}
              {candleLit && (
                <g>
                  <motion.ellipse
                    cx="160"
                    cy="48"
                    rx="16"
                    ry="22"
                    fill="#FFECB3"
                    opacity="0.45"
                    animate={{ scale: [1, 1.25, 0.95, 1.15, 1] }}
                    transition={{ repeat: Infinity, duration: 1.2 }}
                  />
                  <motion.path
                    d="M160,28 C170,42 172,56 160,62 C148,56 150,42 160,28 Z"
                    fill="#FF9800"
                    animate={{
                      scaleX: [1, 0.88, 1.08, 0.94, 1],
                      scaleY: [1, 1.08, 0.94, 1.05, 1]
                    }}
                    transition={{ repeat: Infinity, duration: 0.8 }}
                  />
                  <path
                    d="M160,38 C165,46 166,55 160,59 C154,55 155,46 160,38 Z"
                    fill="#FFF59D"
                  />
                </g>
              )}

              {/* Smoke Wisps when Blown Out */}
              {showSmoke && (
                <g>
                  <motion.circle
                    cx="160"
                    cy="55"
                    r="5"
                    fill="#B0BEC5"
                    initial={{ opacity: 0.8, y: 0, scale: 0.6 }}
                    animate={{ opacity: 0, y: -38, x: 12, scale: 2.2 }}
                    transition={{ duration: 2 }}
                  />
                  <motion.circle
                    cx="157"
                    cy="48"
                    r="4"
                    fill="#CFD8DC"
                    initial={{ opacity: 0.7, y: 0, scale: 0.5 }}
                    animate={{ opacity: 0, y: -48, x: -14, scale: 2.5 }}
                    transition={{ duration: 2.3 }}
                  />
                </g>
              )}
            </svg>

            {candleLit && (
              <span className="inline-flex items-center gap-1.5 text-xs bg-pink-100 text-rose-700 px-3.5 py-1.5 rounded-full font-normal animate-bounce mt-2">
                <Flame className="w-3.5 h-3.5 text-orange-500" /> Klik kue atau lilin untuk meniupnya!
              </span>
            )}
          </div>

          {/* Celebration Message after blowing candle */}
          <AnimatePresence mode="wait">
            {!candleLit && (
              <motion.div
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                className="mt-6 flex flex-col items-center space-y-3"
              >
                <div className="inline-flex items-center gap-2 text-pink-600 font-serif italic text-2xl sm:text-3xl">
                  <PartyPopper className="w-6 h-6" />
                  <span>Yeay! Selamat Ulang Tahun ke-21!</span>
                </div>
                <p className="text-sm font-light text-rose-800 max-w-md">
                  Semoga semua doa dan harapanmu di tanggal 19 Desember 2026 ini dikabulkan satu per satu oleh semesta!
                </p>
                <button
                  onClick={handleRelight}
                  className="inline-flex items-center gap-1.5 text-xs px-4 py-2 rounded-full bg-pink-100 hover:bg-pink-200 text-rose-800 transition-colors cursor-pointer"
                >
                  <RotateCcw className="w-3.5 h-3.5" /> Nyalakan Lilin Lagi
                </button>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>

      {/* --------------------------------------------------------------------
          PART 2: 21 REASONS WHY YOU'RE AWESOME (Interactive Flip Cards)
      -------------------------------------------------------------------- */}
      <div className="space-y-8">
        <div className="text-center max-w-2xl mx-auto">
          <span className="text-xs uppercase tracking-[0.25em] text-pink-500 font-normal">
            21 Little Things
          </span>
          <h2 className="font-serif italic text-4xl sm:text-5xl text-rose-950 mt-1 mb-3">
            21 Reasons Why You&apos;re Awesome
          </h2>
          <p className="font-light text-rose-800/80 text-sm sm:text-base">
            Ketuk setiap kartu bernomor 1–21 untuk membuka alasan kenapa kamu adalah sahabat paling luar biasa.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5">
          {REASONS_21.map((item) => {
            const isFlipped = flippedIds.includes(item.id);
            return (
              <motion.div
                key={item.id}
                layout
                onClick={() => toggleReason(item.id)}
                whileHover={{ y: -4 }}
                whileTap={{ scale: 0.98 }}
                className={`cursor-pointer rounded-2xl p-5 border transition-all duration-300 shadow-sm ${
                  isFlipped
                    ? 'bg-gradient-to-br from-pink-500 to-rose-400 text-white border-pink-400 shadow-pink-300/50 shadow-lg'
                    : 'bg-white/75 backdrop-blur-md text-rose-950 border-pink-200/80 hover:border-pink-300'
                }`}
              >
                <div className="flex items-center justify-between mb-2.5">
                  <span
                    className={`w-8 h-8 rounded-full flex items-center justify-center font-serif italic text-lg ${
                      isFlipped
                        ? 'bg-white/25 text-white'
                        : 'bg-pink-100 text-pink-600'
                    }`}
                  >
                    #{item.id}
                  </span>
                  <span
                    className={`text-[10px] uppercase tracking-wider px-2.5 py-0.5 rounded-full ${
                      isFlipped
                        ? 'bg-white/20 text-pink-50'
                        : 'bg-pink-50 text-pink-500'
                    }`}
                  >
                    {item.tag}
                  </span>
                </div>

                {isFlipped ? (
                  <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    className="space-y-1.5"
                  >
                    <h3 className="font-serif italic text-xl">{item.title}</h3>
                    <p className="font-light text-sm text-pink-50 leading-relaxed">
                      {item.desc}
                    </p>
                  </motion.div>
                ) : (
                  <div className="py-4 flex items-center justify-between">
                    <span className="font-light text-sm text-rose-700">
                      Ketuk untuk membuka alasan #{item.id}
                    </span>
                    <Sparkles className="w-4 h-4 text-pink-400" />
                  </div>
                )}
              </motion.div>
            );
          })}
        </div>
      </div>

      {/* --------------------------------------------------------------------
          PART 3: INTERACTIVE WISH JAR & MINI GIFT BOX
      -------------------------------------------------------------------- */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-stretch">
        {/* Interactive Wish Jar */}
        <div className="bg-white/75 backdrop-blur-md border border-pink-200/80 rounded-3xl p-6 sm:p-8 shadow-lg shadow-pink-200/30 flex flex-col justify-between">
          <div>
            <div className="flex items-center gap-2 text-pink-500 text-xs uppercase tracking-widest mb-1">
              <Star className="w-4 h-4" /> 21st Wish Jar
            </div>
            <h3 className="font-serif italic text-3xl text-rose-950 mb-2">
              Wadah Harapan Usia 21
            </h3>
            <p className="font-light text-sm text-rose-800/80 mb-5">
              Tulis harapan, doa, atau impianmu di usia 21 dan masukkan ke dalam toples bintang ajaib ini.
            </p>

            {/* Wish Form */}
            <form onSubmit={handleAddWish} className="flex gap-2 mb-6">
              <input
                type="text"
                value={wishInput}
                onChange={(e) => setWishInput(e.target.value)}
                placeholder="Tulis harapanmu di usia 21..."
                className="flex-1 px-4 py-2.5 rounded-xl bg-pink-50/80 border border-pink-200 text-rose-950 placeholder:text-rose-400 text-sm font-light focus:outline-none focus:ring-2 focus:ring-pink-400"
              />
              <button
                type="submit"
                className="px-4 py-2.5 rounded-xl bg-gradient-to-r from-pink-500 to-rose-400 text-white text-sm font-normal shadow-md hover:opacity-95 active:scale-95 transition-all flex items-center gap-1.5 cursor-pointer"
              >
                <Sparkles className="w-4 h-4" /> Simpan
              </button>
            </form>
          </div>

          {/* Visual Glass Jar with Glowing Wish Notes */}
          <div className="relative mx-auto w-full max-w-sm bg-gradient-to-b from-pink-50/90 to-pink-100/70 border-2 border-pink-300/70 rounded-b-[2.5rem] rounded-t-2xl p-4 pt-6 min-h-[210px] shadow-inner">
            {/* Jar Lid */}
            <div className="absolute -top-3.5 left-1/2 -translate-x-1/2 w-36 h-5 bg-gradient-to-r from-rose-300 via-pink-200 to-rose-300 rounded-full border border-pink-400/50 shadow-sm" />

            <div className="flex flex-wrap gap-2 max-h-44 overflow-y-auto pr-1">
              <AnimatePresence>
                {wishes.map((w) => (
                  <motion.div
                    key={w.id}
                    initial={{ y: -40, opacity: 0, scale: 0.7 }}
                    animate={{ y: 0, opacity: 1, scale: 1 }}
                    transition={{ type: 'spring', bounce: 0.45 }}
                    style={{ borderColor: w.color }}
                    className="bg-white/90 border rounded-xl px-3 py-2 text-xs text-rose-900 shadow-sm flex items-start gap-1.5 w-full"
                  >
                    <Star
                      style={{ color: w.color, fill: w.color }}
                      className="w-3.5 h-3.5 shrink-0 mt-0.5"
                    />
                    <span className="font-light leading-snug">{w.text}</span>
                  </motion.div>
                ))}
              </AnimatePresence>
            </div>
          </div>
        </div>

        {/* Interactive Mini Gift Box */}
        <div className="bg-white/75 backdrop-blur-md border border-pink-200/80 rounded-3xl p-6 sm:p-8 shadow-lg shadow-pink-200/30 flex flex-col items-center justify-between text-center">
          <div>
            <div className="inline-flex items-center gap-1.5 text-pink-500 text-xs uppercase tracking-widest mb-1">
              <Gift className="w-4 h-4" /> Surprise Keepsake
            </div>
            <h3 className="font-serif italic text-3xl text-rose-950 mb-2">
              Kotak Kado Kejutan
            </h3>
            <p className="font-light text-sm text-rose-800/80">
              Ada voucher spesial dari sahabatmu di dalam kotak ini. Klik kotaknya untuk membuka!
            </p>
          </div>

          <div className="my-6 flex flex-col items-center justify-center w-full">
            {!giftOpened ? (
              <motion.button
                onClick={handleOpenGift}
                whileHover={{ scale: 1.06, rotate: [-1, 1, -1, 0] }}
                whileTap={{ scale: 0.94 }}
                className="relative w-44 h-44 flex flex-col items-center justify-center cursor-pointer group"
              >
                {/* Gift Lid */}
                <motion.div
                  animate={{ y: [0, -5, 0] }}
                  transition={{ repeat: Infinity, duration: 2 }}
                  className="w-40 h-10 bg-gradient-to-r from-pink-500 via-rose-400 to-pink-500 rounded-xl shadow-md relative z-10 flex items-center justify-center"
                >
                  {/* Bow */}
                  <div className="w-8 h-8 rounded-full border-4 border-amber-200 -mt-6 bg-pink-400" />
                </motion.div>
                {/* Gift Base */}
                <div className="w-36 h-28 bg-gradient-to-b from-pink-300 to-pink-400 rounded-b-2xl shadow-lg flex items-center justify-center relative">
                  <div className="w-6 h-full bg-amber-200/90" />
                  <span className="absolute bottom-3 text-[11px] bg-white/90 text-rose-800 px-3 py-0.5 rounded-full shadow">
                    Klik Buka Kado
                  </span>
                </div>
              </motion.button>
            ) : (
              <motion.div
                initial={{ scale: 0.7, opacity: 0, rotateY: 90 }}
                animate={{ scale: 1, opacity: 1, rotateY: 0 }}
                transition={{ type: 'spring', duration: 0.8 }}
                className="w-full max-w-sm bg-gradient-to-br from-rose-100 via-pink-50 to-amber-50 border-2 border-dashed border-pink-400 rounded-2xl p-6 shadow-xl relative overflow-hidden"
              >
                <div className="text-xs uppercase tracking-widest text-pink-600 mb-1">
                  ★ Official Bestfriend Golden Ticket ★
                </div>
                <h4 className="font-serif italic text-2xl sm:text-3xl text-rose-950 mb-2">
                  1x Traktiran Kopi & Dessert Favoritmu!
                </h4>
                <p className="font-light text-xs sm:text-sm text-rose-800 leading-relaxed mb-4">
                  Berlaku kapan saja kamu mau! Plus gratis sesi curhat sepuasnya, pelukan hangat, dan foto-foto estetik bareng sahabat terbaikmu.
                </p>
                <div className="text-[11px] text-pink-600 font-normal">
                  Valid Mulai: 19 Desember 2026 • Seumur Hidup
                </div>
              </motion.div>
            )}
          </div>

          <p className="text-xs font-light text-rose-500">
            {giftOpened
              ? "Screenshot tiket ini dan klaim langsung ke sahabatmu ya! 🎀"
              : "Psst... isinya nggak bakal kadaluarsa!"}
          </p>
        </div>
      </div>
    </section>
  );
};

// ============================================================================
// SECTION 3: QUIZZES, TIMELINE, OPEN WHEN ENVELOPES & FORTUNE TAROT
// ============================================================================

const MemoriesAndGamesSection: React.FC<{ triggerConfetti: () => void }> = ({ triggerConfetti }) => {
  // 1. Mini-Game 1: How Well Do You Know Me?
  const [knowMeAnswers, setKnowMeAnswers] = useState<Record<number, number>>({});
  const knowMeScore = QUIZ_KNOW_ME.reduce(
    (acc, q) =>
      knowMeAnswers[q.id] !== undefined &&
      (q.anyCorrect || knowMeAnswers[q.id] === q.correctIndex)
        ? acc + 1
        : acc,
    0
  );
  const allKnowMeAnswered = Object.keys(knowMeAnswers).length === QUIZ_KNOW_ME.length;

  // 2. Friendship Timeline (editable)
  const [timeline, setTimeline] = useState<TimelineMilestone[]>(INITIAL_TIMELINE);
  const [editingId, setEditingId] = useState<number | null>(null);
  const [editDesc, setEditDesc] = useState('');

  const startEditTimeline = (item: TimelineMilestone) => {
    setEditingId(item.id);
    setEditDesc(item.description);
  };

  const saveEditTimeline = (id: number) => {
    setTimeline((prev) =>
      prev.map((m) => (m.id === id ? { ...m, description: editDesc } : m))
    );
    setEditingId(null);
  };

  // 3. Mini-Quiz 2: How Well Do You Know Our Friendship?
  const [friendshipAnswers, setFriendshipAnswers] = useState<Record<number, number>>({});
  const friendshipScore = QUIZ_FRIENDSHIP.reduce(
    (acc, q) => (friendshipAnswers[q.id] === q.correctIndex ? acc + 1 : acc),
    0
  );
  const allFriendshipAnswered = Object.keys(friendshipAnswers).length === QUIZ_FRIENDSHIP.length;

  // 4. Open When Envelopes
  const [selectedLetter, setSelectedLetter] = useState<OpenWhenLetter | null>(null);

  // 5. 21st Year Fortune Cookie / Tarot Card
  const [fortuneIndex, setFortuneIndex] = useState<number | null>(null);
  const [isShuffling, setIsShuffling] = useState(false);

  const drawFortune = () => {
    setIsShuffling(true);
    setTimeout(() => {
      const nextIdx =
        fortuneIndex === null
          ? 0
          : (fortuneIndex + 1 + Math.floor(Math.random() * (FORTUNES_21.length - 1))) %
            FORTUNES_21.length;
      setFortuneIndex(nextIdx);
      setIsShuffling(false);
      triggerConfetti();
    }, 650);
  };

  return (
    <section
      id="memories"
      className="relative py-24 px-4 sm:px-8 max-w-6xl mx-auto space-y-28"
    >
      {/* --------------------------------------------------------------------
          1. KUIS SEBERAPA KENAL ("How Well Do You Know Me?")
      -------------------------------------------------------------------- */}
      <div className="bg-white/75 backdrop-blur-md border border-pink-200/80 rounded-3xl p-6 sm:p-10 shadow-xl shadow-pink-200/30">
        <div className="text-center max-w-2xl mx-auto mb-8">
          <span className="text-xs uppercase tracking-[0.25em] text-pink-500">
            Mini-Game #1 • Secret Message Unlock
          </span>
          <h2 className="font-serif italic text-3xl sm:text-5xl text-rose-950 mt-1 mb-2">
            How Well Do You Know Me?
          </h2>
          <p className="font-light text-sm text-rose-800/80">
            Jawab 4 pertanyaan tentang kebiasaan & kenangan kita untuk membuka pesan rahasia!
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {QUIZ_KNOW_ME.map((q) => {
            const chosen = knowMeAnswers[q.id];
            const isAnswered = chosen !== undefined;
            const isAllCorrectMode = q.correctIndex === -1;
            const isCorrect = isAllCorrectMode ? isAnswered : chosen === q.correctIndex;

            return (
              <div
                key={q.id}
                className="p-5 rounded-2xl bg-pink-50/70 border border-pink-200/70 space-y-3"
              >
                <p className="font-normal text-rose-950 text-sm sm:text-base">
                  {q.id}. {q.question}
                </p>
                <div className="space-y-2">
                  {q.options.map((opt, idx) => {
                    let btnStyle =
                      'bg-white hover:bg-pink-100/80 text-rose-900 border-pink-200';
                    if (isAnswered) {
                      if (isAllCorrectMode && idx === chosen) {
                        btnStyle = 'bg-emerald-100 border-emerald-400 text-emerald-900 font-normal';
                      } else if (!isAllCorrectMode && idx === q.correctIndex) {
                        btnStyle = 'bg-emerald-100 border-emerald-400 text-emerald-900 font-normal';
                      } else if (!isAllCorrectMode && idx === chosen) {
                        btnStyle = 'bg-rose-200 border-rose-400 text-rose-900';
                      }
                    }

                    return (
                      <button
                        key={idx}
                        onClick={() =>
                          setKnowMeAnswers((prev) => ({ ...prev, [q.id]: idx }))
                        }
                        className={`w-full text-left px-3.5 py-2.5 rounded-xl border text-xs sm:text-sm font-light transition-all cursor-pointer ${btnStyle}`}
                      >
                        {opt}
                      </button>
                    );
                  })}
                </div>
                {isAnswered && (
                  <p className="text-xs text-pink-700 font-light pt-1 leading-relaxed">
                    {isCorrect ? '✨ Mantap! ' : '😜 Hampir! '} {q.funNote}
                  </p>
                )}
              </div>
            );
          })}
        </div>

        {/* Secret Unlocked Message */}
        <AnimatePresence>
          {allKnowMeAnswered && (
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              className="mt-8 p-6 sm:p-8 rounded-2xl bg-gradient-to-r from-pink-500 via-rose-400 to-fuchsia-400 text-white shadow-lg text-center"
            >
              <div className="inline-flex items-center gap-1.5 text-xs uppercase tracking-widest bg-white/20 px-3 py-1 rounded-full mb-3">
                <Unlock className="w-3.5 h-3.5" /> Pesan Rahasia Terbuka ({knowMeScore}/4 Cocok Banget)
              </div>
              <h3 className="font-serif italic text-2xl sm:text-3xl mb-2">
                “Terima kasih sudah menjadi rumah paling nyaman sejak zaman SMK sampai usia 21 ini.”
              </h3>
              <p className="font-light text-sm sm:text-base text-pink-50 max-w-2xl mx-auto leading-relaxed">
                Nggak peduli pilihan jawabannya yang mana, kenyataannya kamu adalah orang yang paling ngerti aku dari topik A sampai Z—mulai dari bahas vtuber, gibah seru, sampai nemenin di hari-hari terberatku. Di usia ke-21 pada 19 Desember 2026 ini, semoga semesta selalu melimpahkan kebahagiaan paling manis buat kamu!
              </p>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* --------------------------------------------------------------------
          2. OUR FRIENDSHIP TIMELINE (Jejak Waktu Persahabatan)
      -------------------------------------------------------------------- */}
      <div className="space-y-8">
        <div className="text-center max-w-2xl mx-auto">
          <span className="text-xs uppercase tracking-[0.25em] text-pink-500">
            🗺️ Jejak Waktu Persahabatan
          </span>
          <h2 className="font-serif italic text-4xl sm:text-5xl text-rose-950 mt-1 mb-2">
            Our Friendship Timeline
          </h2>
          <p className="font-light text-sm text-rose-800/80">
            Perjalanan kita dari awal bertemu hingga merayakan ulang tahunmu yang ke-21. (Kamu juga bisa mengedit catatan kenangannya!)
          </p>
        </div>

        <div className="relative max-w-3xl mx-auto pl-6 sm:pl-10 border-l-2 border-pink-300 space-y-8">
          {timeline.map((item, index) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="relative bg-white/80 backdrop-blur-md border border-pink-200 rounded-2xl p-5 sm:p-6 shadow-md shadow-pink-200/30"
            >
              {/* Timeline Node Dot */}
              <div className="absolute -left-[35px] sm:-left-[51px] top-6 w-8 h-8 rounded-full bg-gradient-to-tr from-pink-500 to-rose-300 text-white flex items-center justify-center text-sm shadow">
                {item.emoji}
              </div>

              <div className="flex flex-wrap items-center justify-between gap-2 mb-1.5">
                <span className="text-xs font-normal uppercase tracking-wider text-pink-600 bg-pink-100 px-3 py-0.5 rounded-full">
                  {item.date}
                </span>
                {editingId === item.id ? (
                  <button
                    onClick={() => saveEditTimeline(item.id)}
                    className="inline-flex items-center gap-1 text-xs text-emerald-700 bg-emerald-100 px-2.5 py-1 rounded-full cursor-pointer"
                  >
                    <Check className="w-3 h-3" /> Simpan
                  </button>
                ) : (
                  <button
                    onClick={() => startEditTimeline(item)}
                    className="inline-flex items-center gap-1 text-xs text-rose-500 hover:text-rose-800 cursor-pointer"
                  >
                    <Edit3 className="w-3 h-3" /> Edit Kenangan
                  </button>
                )}
              </div>

              <h3 className="font-serif italic text-2xl text-rose-950 mb-1.5">
                {item.title}
              </h3>

              {editingId === item.id ? (
                <textarea
                  value={editDesc}
                  onChange={(e) => setEditDesc(e.target.value)}
                  rows={2}
                  className="w-full p-2.5 rounded-xl bg-pink-50 border border-pink-300 text-sm text-rose-950 font-light focus:outline-none"
                />
              ) : (
                <p className="font-light text-sm text-rose-800 leading-relaxed">
                  {item.description}
                </p>
              )}
            </motion.div>
          ))}
        </div>
      </div>

      {/* --------------------------------------------------------------------
          3. MINI-QUIZ: "How Well Do You Know Our Friendship?"
      -------------------------------------------------------------------- */}
      <div className="bg-gradient-to-br from-pink-100/80 via-white/80 to-purple-100/80 backdrop-blur-md border border-pink-200 rounded-3xl p-6 sm:p-10 shadow-lg">
        <div className="text-center max-w-xl mx-auto mb-8">
          <span className="text-xs uppercase tracking-[0.25em] text-purple-500">
            🧠 Friendship Compatibility Challenge
          </span>
          <h2 className="font-serif italic text-3xl sm:text-5xl text-rose-950 mt-1 mb-2">
            How Well Do You Know Our Friendship?
          </h2>
          <p className="font-light text-sm text-rose-800/80">
            Uji seberapa kompak telepati persahabatan kita!
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {QUIZ_FRIENDSHIP.map((q) => {
            const chosen = friendshipAnswers[q.id];
            return (
              <div
                key={q.id}
                className="bg-white/90 rounded-2xl p-5 border border-pink-200/80 flex flex-col justify-between space-y-4"
              >
                <p className="text-sm font-normal text-rose-950">{q.question}</p>
                <div className="space-y-2">
                  {q.options.map((opt, idx) => (
                    <button
                      key={idx}
                      onClick={() =>
                        setFriendshipAnswers((prev) => ({ ...prev, [q.id]: idx }))
                      }
                      className={`w-full text-left px-3 py-2 rounded-xl text-xs font-light border transition-all cursor-pointer ${
                        chosen === idx
                          ? idx === q.correctIndex
                            ? 'bg-pink-500 text-white border-pink-500'
                            : 'bg-rose-200 text-rose-950 border-rose-300'
                          : 'bg-pink-50/60 hover:bg-pink-100 text-rose-900 border-pink-100'
                      }`}
                    >
                      {opt}
                    </button>
                  ))}
                </div>
                {chosen !== undefined && (
                  <p className="text-[11px] text-purple-700 font-light">{q.funNote}</p>
                )}
              </div>
            );
          })}
        </div>

        {allFriendshipAnswered && (
          <motion.div
            initial={{ scale: 0.95, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            className="mt-6 text-center bg-white/90 border border-pink-300 rounded-2xl p-4 max-w-lg mx-auto"
          >
            <div className="flex items-center justify-center gap-2 text-pink-600 font-serif italic text-2xl">
              <Award className="w-6 h-6" />
              <span>
                Skor Kekompakan: {Math.round((friendshipScore / QUIZ_FRIENDSHIP.length) * 100)}% Soulmate!
              </span>
            </div>
            <p className="text-xs font-light text-rose-700 mt-1">
              Status Resmi: BestFriends Forever & Ever (Certified 2026)
            </p>
          </motion.div>
        )}
      </div>

      {/* --------------------------------------------------------------------
          4. "OPEN WHEN..." ENVELOPES (Amplop Digital Sesuai Mood)
      -------------------------------------------------------------------- */}
      <div className="space-y-8">
        <div className="text-center max-w-2xl mx-auto">
          <span className="text-xs uppercase tracking-[0.25em] text-pink-500">
            💌 Digital Mood Envelopes
          </span>
          <h2 className="font-serif italic text-4xl sm:text-5xl text-rose-950 mt-1 mb-2">
            &ldquo;Open When...&rdquo; Envelopes
          </h2>
          <p className="font-light text-sm text-rose-800/80">
            Pilih dan buka amplop digital ini sesuai dengan suasana hatimu kapan pun kamu membutuhkannya.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {OPEN_WHEN_LETTERS.map((env) => (
            <motion.button
              key={env.id}
              whileHover={{ y: -5, scale: 1.01 }}
              whileTap={{ scale: 0.98 }}
              onClick={() => setSelectedLetter(env)}
              className="group relative bg-gradient-to-b from-pink-50 to-rose-100/90 border border-pink-300/80 rounded-2xl p-6 text-left shadow-md hover:shadow-xl hover:shadow-pink-200/50 transition-all cursor-pointer overflow-hidden"
            >
              {/* Envelope Flap Line */}
              <div className="flex items-center justify-between mb-5">
                <span className="text-[11px] uppercase tracking-wider text-rose-600 bg-white/80 px-2.5 py-0.5 rounded-full">
                  {env.mood}
                </span>
                {/* Wax Seal */}
                <div
                  style={{ backgroundColor: env.sealColor }}
                  className="w-9 h-9 rounded-full flex items-center justify-center text-white shadow-md group-hover:scale-110 transition-transform"
                >
                  <Heart className="w-4 h-4 fill-white" />
                </div>
              </div>

              <h3 className="font-serif italic text-2xl text-rose-950 mb-1">
                {env.label}
              </h3>
              <p className="text-xs font-light text-rose-700 flex items-center gap-1.5 mt-3">
                <Mail className="w-3.5 h-3.5 text-pink-500" /> Ketuk segel untuk membuka surat
              </p>
            </motion.button>
          ))}
        </div>

        {/* Letter Modal */}
        <AnimatePresence>
          {selectedLetter && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedLetter(null)}
              className="fixed inset-0 z-50 bg-rose-950/40 backdrop-blur-sm flex items-center justify-center p-4"
            >
              <motion.div
                initial={{ scale: 0.88, y: 20, opacity: 0 }}
                animate={{ scale: 1, y: 0, opacity: 1 }}
                exit={{ scale: 0.88, y: 20, opacity: 0 }}
                onClick={(e) => e.stopPropagation()}
                className="bg-[#FFF9FB] border-2 border-pink-200 rounded-3xl p-6 sm:p-9 max-w-lg w-full shadow-2xl relative"
              >
                <button
                  onClick={() => setSelectedLetter(null)}
                  className="absolute top-4 right-4 w-8 h-8 rounded-full bg-pink-100 hover:bg-pink-200 text-rose-800 flex items-center justify-center cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>

                <div className="inline-flex items-center gap-1.5 text-xs text-pink-600 uppercase tracking-widest mb-2">
                  <MailOpen className="w-4 h-4" /> {selectedLetter.label}
                </div>
                <h3 className="font-serif italic text-3xl text-rose-950 mb-4">
                  {selectedLetter.title}
                </h3>
                <p className="font-light text-rose-900 leading-relaxed text-sm sm:text-base mb-5">
                  {selectedLetter.message}
                </p>
                <div className="pt-4 border-t border-pink-200/80 flex items-center justify-between text-xs text-rose-600 font-light">
                  <span>{selectedLetter.ps}</span>
                </div>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* --------------------------------------------------------------------
          5. "21ST YEAR FORTUNE COOKIE / TAROT CARD"
      -------------------------------------------------------------------- */}
      <div className="bg-gradient-to-br from-[#2B193D] via-[#4A2559] to-[#8E416E] text-white rounded-3xl p-8 sm:p-12 shadow-2xl text-center relative overflow-hidden">
        <div className="relative z-10 max-w-xl mx-auto flex flex-col items-center">
          <span className="text-xs uppercase tracking-[0.25em] text-pink-200 mb-2">
            🔮 Cosmic Oracle • Age 21
          </span>
          <h2 className="font-serif italic text-3xl sm:text-5xl text-white mb-3">
            21st Year Tarot & Fortune
          </h2>
          <p className="font-light text-sm text-pink-100/90 mb-8">
            Tarik satu kartu ramalan kosmik untuk melihat energi, warna keberuntungan, dan mantra spesialmu di usia 21!
          </p>

          <AnimatePresence mode="wait">
            {fortuneIndex !== null && !isShuffling ? (
              <motion.div
                key={fortuneIndex}
                initial={{ rotateY: 90, opacity: 0, scale: 0.9 }}
                animate={{ rotateY: 0, opacity: 1, scale: 1 }}
                exit={{ rotateY: -90, opacity: 0 }}
                transition={{ duration: 0.5 }}
                className="w-full bg-white/15 backdrop-blur-md border border-pink-200/40 rounded-2xl p-6 sm:p-7 mb-7 text-center shadow-xl"
              >
                <div className="text-[11px] uppercase tracking-[0.2em] text-pink-200 mb-1">
                  {FORTUNES_21[fortuneIndex].arcana}
                </div>
                <h3 className="font-serif italic text-3xl text-pink-100 mb-3">
                  {FORTUNES_21[fortuneIndex].title}
                </h3>
                <p className="font-light text-sm sm:text-base text-white/95 leading-relaxed mb-4">
                  {FORTUNES_21[fortuneIndex].prediction}
                </p>
                <div className="bg-white/10 rounded-xl p-3 mb-4">
                  <p className="font-serif italic text-lg text-pink-200">
                    {FORTUNES_21[fortuneIndex].mantra}
                  </p>
                </div>
                <div className="inline-flex items-center gap-2 text-xs text-pink-100">
                  <span
                    style={{ backgroundColor: FORTUNES_21[fortuneIndex].luckyHex }}
                    className="w-3.5 h-3.5 rounded-full border border-white"
                  />
                  <span>Lucky Aura Color: {FORTUNES_21[fortuneIndex].luckyColor}</span>
                </div>
              </motion.div>
            ) : (
              <motion.div
                animate={isShuffling ? { rotate: [0, -6, 6, -6, 0], scale: [1, 1.04, 1] } : {}}
                transition={{ duration: 0.6 }}
                onClick={drawFortune}
                className="w-48 h-64 rounded-2xl border-2 border-pink-200/60 bg-gradient-to-b from-pink-400/30 to-purple-900/50 backdrop-blur-md flex flex-col items-center justify-center p-4 mb-7 cursor-pointer hover:border-pink-200 shadow-lg"
              >
                <Wand2 className="w-10 h-10 text-pink-200 mb-3" />
                <span className="font-serif italic text-xl text-pink-100">
                  {isShuffling ? 'Mengocok Bintang...' : 'Kartu Takdir 21'}
                </span>
                <span className="text-[11px] font-light text-pink-200/80 mt-1">
                  Klik untuk menarik kartu
                </span>
              </motion.div>
            )}
          </AnimatePresence>

          <button
            onClick={drawFortune}
            className="px-6 py-3 rounded-full bg-gradient-to-r from-pink-400 to-rose-400 hover:from-pink-300 hover:to-rose-300 text-rose-950 font-normal text-sm shadow-lg transition-all cursor-pointer flex items-center gap-2"
          >
            <Sparkles className="w-4 h-4" />
            <span>{fortuneIndex === null ? 'Buka Ramalan Usia 21' : 'Tarik Kartu Lainnya'}</span>
          </button>
        </div>
      </div>
    </section>
  );
};

// ============================================================================
// SECTION 4: "21 BEFORE 22" BUCKET LIST & TIME CAPSULE TO AGE 22
// ============================================================================

const FutureAndTimeCapsuleSection: React.FC<{ triggerConfetti: () => void }> = ({
  triggerConfetti
}) => {
  // 1. "21 Before 22" Bucket List (persisted in localStorage)
  const [bucketList, setBucketList] = useState<BucketItem[]>(() => {
    try {
      const saved = localStorage.getItem('bday21_bucket');
      return saved ? JSON.parse(saved) : DEFAULT_BUCKET_LIST;
    } catch {
      return DEFAULT_BUCKET_LIST;
    }
  });
  const [newBucketText, setNewBucketText] = useState('');

  useEffect(() => {
    try {
      localStorage.setItem('bday21_bucket', JSON.stringify(bucketList));
    } catch {
      // ignore storage error
    }
  }, [bucketList]);

  const toggleBucketItem = (id: string) => {
    setBucketList((prev) =>
      prev.map((item) => {
        if (item.id === id) {
          const nextState = !item.completed;
          if (nextState) triggerConfetti();
          return { ...item, completed: nextState };
        }
        return item;
      })
    );
  };

  const handleAddBucket = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newBucketText.trim()) return;
    setBucketList((prev) => [
      ...prev,
      { id: Date.now().toString(), text: newBucketText.trim(), completed: false }
    ]);
    setNewBucketText('');
  };

  const completedCount = bucketList.filter((b) => b.completed).length;
  const progressPercent =
    bucketList.length > 0 ? Math.round((completedCount / bucketList.length) * 100) : 0;

  // 2. Time Capsule: Letter to 22-year-old self (Open Dec 19, 2027)
  const [capsuleLetter, setCapsuleLetter] = useState<string>(() => {
    try {
      return localStorage.getItem('bday21_capsule_text') || '';
    } catch {
      return '';
    }
  });
  const [isSealed, setIsSealed] = useState<boolean>(() => {
    try {
      return localStorage.getItem('bday21_capsule_sealed') === 'true';
    } catch {
      return false;
    }
  });
  const [countdown, setCountdown] = useState({ days: 365, hours: 0, minutes: 0, seconds: 0 });

  useEffect(() => {
    const targetDate = new Date('2027-12-19T00:00:00').getTime();
    const updateTimer = () => {
      const now = Date.now();
      const diff = Math.max(0, targetDate - now);
      setCountdown({
        days: Math.floor(diff / (1000 * 60 * 60 * 24)),
        hours: Math.floor((diff / (1000 * 60 * 60)) % 24),
        minutes: Math.floor((diff / 1000 / 60) % 60),
        seconds: Math.floor((diff / 1000) % 60)
      });
    };
    updateTimer();
    const timer = setInterval(updateTimer, 1000);
    return () => clearInterval(timer);
  }, []);

  const handleSealCapsule = () => {
    if (!capsuleLetter.trim()) return;
    setIsSealed(true);
    try {
      localStorage.setItem('bday21_capsule_text', capsuleLetter);
      localStorage.setItem('bday21_capsule_sealed', 'true');
    } catch {
      // ignore
    }
    triggerConfetti();
  };

  const handleDownloadLetter = () => {
    const content = `TIME CAPSULE: SURAT UNTUK DIRIMU DI USIA 22\nDitulis pada: 19 Desember 2026\nDibuka pada: 19 Desember 2027\n--------------------------------------------\n\n${capsuleLetter}\n\n--------------------------------------------\nHappy 21st Birthday — From: Your BestFriend`;
    const blob = new Blob([content], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'Time-Capsule-Usia-22.txt';
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <section
      id="future"
      className="relative py-24 px-4 sm:px-8 max-w-6xl mx-auto space-y-28"
    >
      {/* --------------------------------------------------------------------
          1. "21 BEFORE 22" BUCKET LIST
      -------------------------------------------------------------------- */}
      <div className="bg-white/80 backdrop-blur-md border border-pink-200/80 rounded-3xl p-6 sm:p-10 shadow-xl shadow-pink-200/30">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-6">
          <div>
            <span className="text-xs uppercase tracking-[0.25em] text-pink-500">
              ✅ Checklist Seru Tahun Ini
            </span>
            <h2 className="font-serif italic text-4xl sm:text-5xl text-rose-950 mt-1">
              &ldquo;21 Before 22&rdquo; Bucket List
            </h2>
          </div>

          {/* Progress Counter */}
          <div className="bg-pink-50 border border-pink-200 rounded-2xl px-4 py-3 min-w-[210px]">
            <div className="flex justify-between text-xs text-rose-800 mb-1.5">
              <span>Tercapai</span>
              <span className="font-normal">
                {completedCount} / {bucketList.length} ({progressPercent}%)
              </span>
            </div>
            <div className="w-full h-2.5 bg-pink-200/70 rounded-full overflow-hidden">
              <motion.div
                animate={{ width: `${progressPercent}%` }}
                className="h-full bg-gradient-to-r from-pink-500 to-rose-400 rounded-full"
              />
            </div>
          </div>
        </div>

        {/* Add Custom Bucket List Item */}
        <form onSubmit={handleAddBucket} className="flex gap-2 mb-6">
          <input
            type="text"
            value={newBucketText}
            onChange={(e) => setNewBucketText(e.target.value)}
            placeholder="Tambahkan target atau impian serumu sebelum usia 22..."
            className="flex-1 px-4 py-2.5 rounded-xl bg-pink-50/70 border border-pink-200 text-sm text-rose-950 placeholder:text-rose-400 font-light focus:outline-none focus:ring-2 focus:ring-pink-400"
          />
          <button
            type="submit"
            className="px-4 py-2.5 rounded-xl bg-pink-500 hover:bg-pink-600 text-white text-sm flex items-center gap-1.5 transition-colors cursor-pointer"
          >
            <Plus className="w-4 h-4" /> Tambah
          </button>
        </form>

        {/* Checklist Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
          {bucketList.map((item) => (
            <button
              key={item.id}
              onClick={() => toggleBucketItem(item.id)}
              className={`flex items-start gap-3 p-3.5 rounded-2xl border text-left transition-all cursor-pointer ${
                item.completed
                  ? 'bg-pink-100/80 border-pink-300 text-rose-600'
                  : 'bg-white/90 hover:bg-pink-50/80 border-pink-100 text-rose-950'
              }`}
            >
              {item.completed ? (
                <CheckCircle2 className="w-5 h-5 text-pink-500 shrink-0 mt-0.5" />
              ) : (
                <Circle className="w-5 h-5 text-pink-300 shrink-0 mt-0.5" />
              )}
              <span
                className={`text-xs sm:text-sm font-light leading-snug ${
                  item.completed ? 'line-through opacity-75' : ''
                }`}
              >
                {item.text}
              </span>
            </button>
          ))}
        </div>
      </div>

      {/* --------------------------------------------------------------------
          2. TIME CAPSULE: SURAT UNTUK DIRIMU DI USIA 22
      -------------------------------------------------------------------- */}
      <div className="bg-gradient-to-br from-rose-100/90 via-pink-50/90 to-purple-100/80 border border-pink-300/80 rounded-3xl p-6 sm:p-12 shadow-xl">
        <div className="max-w-2xl mx-auto text-center">
          <span className="text-xs uppercase tracking-[0.25em] text-pink-600">
            ⏳ Time Capsule • 19 Desember 2027
          </span>
          <h2 className="font-serif italic text-4xl sm:text-5xl text-rose-950 mt-1 mb-3">
            Surat untuk Dirimu di Usia 22
          </h2>
          <p className="font-light text-sm text-rose-800/85 mb-6">
            Tulis pesan, harapan, atau cerita untuk dirimu sendiri di masa depan. Segel kapsul waktu ini dan buka kembali tepat saat kamu berusia 22 tahun!
          </p>

          {/* Live Countdown to December 19, 2027 */}
          <div className="grid grid-cols-4 gap-2 sm:gap-4 max-w-md mx-auto mb-8">
            {[
              { label: 'Hari', val: countdown.days },
              { label: 'Jam', val: countdown.hours },
              { label: 'Menit', val: countdown.minutes },
              { label: 'Detik', val: countdown.seconds }
            ].map((unit) => (
              <div
                key={unit.label}
                className="bg-white/85 backdrop-blur-sm border border-pink-200 rounded-2xl py-3 px-2 shadow-sm"
              >
                <div className="font-serif italic text-2xl sm:text-3xl text-pink-600">
                  {unit.val}
                </div>
                <div className="text-[10px] uppercase tracking-wider text-rose-700 font-light">
                  {unit.label}
                </div>
              </div>
            ))}
          </div>

          {!isSealed ? (
            <div className="space-y-4 text-left">
              <textarea
                value={capsuleLetter}
                onChange={(e) => setCapsuleLetter(e.target.value)}
                rows={6}
                placeholder="Dear 22-year-old me, hari ini tanggal 19 Desember 2026 aku baru saja berulang tahun yang ke-21. Aku harap di usia 22 nanti kamu sudah..."
                className="w-full p-5 rounded-2xl bg-white/95 border border-pink-200 text-rose-950 placeholder:text-rose-400 font-light text-sm sm:text-base leading-relaxed focus:outline-none focus:ring-2 focus:ring-pink-400 shadow-inner"
              />
              <div className="flex justify-center">
                <button
                  onClick={handleSealCapsule}
                  disabled={!capsuleLetter.trim()}
                  className="px-7 py-3.5 rounded-full bg-gradient-to-r from-pink-500 to-rose-500 disabled:opacity-50 text-white text-sm font-normal shadow-lg shadow-pink-300/60 hover:scale-105 active:scale-95 transition-all flex items-center gap-2 cursor-pointer"
                >
                  <Lock className="w-4 h-4" /> Segel Kapsul Waktu (Buka di Usia 22)
                </button>
              </div>
            </div>
          ) : (
            <motion.div
              initial={{ scale: 0.92, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              className="bg-white/90 border-2 border-pink-300 rounded-3xl p-7 shadow-lg space-y-4"
            >
              <div className="w-14 h-14 mx-auto rounded-full bg-gradient-to-tr from-pink-500 to-rose-400 text-white flex items-center justify-center shadow-md">
                <Lock className="w-6 h-6" />
              </div>
              <h3 className="font-serif italic text-3xl text-rose-950">
                Kapsul Waktu Berhasil Disegel!
              </h3>
              <p className="font-light text-sm text-rose-800 max-w-md mx-auto">
                Suratmu tersimpan aman untuk dibuka pada <strong>19 Desember 2027</strong>. Kamu juga bisa mengunduh salinan surat tersegel ini sebagai kenang-kenangan.
              </p>
              <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
                <button
                  onClick={handleDownloadLetter}
                  className="px-5 py-2.5 rounded-full bg-pink-500 hover:bg-pink-600 text-white text-xs sm:text-sm flex items-center gap-1.5 shadow cursor-pointer"
                >
                  <Download className="w-4 h-4" /> Simpan Salinan Surat (.txt)
                </button>
                <button
                  onClick={() => setIsSealed(false)}
                  className="px-4 py-2.5 rounded-full bg-pink-100 hover:bg-pink-200 text-rose-800 text-xs sm:text-sm cursor-pointer"
                >
                  Tulis Ulang / Edit
                </button>
              </div>
            </motion.div>
          )}
        </div>
      </div>
    </section>
  );
};

// ============================================================================
// MAIN APP COMPONENT
// ============================================================================

export function App() {
  const [confettiActive, setConfettiActive] = useState(false);

  const triggerConfetti = () => {
    setConfettiActive(false);
    setTimeout(() => setConfettiActive(true), 20);
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-[#FFF0F5] via-[#FFE4EC] to-[#FADADD] text-rose-950 font-sans selection:bg-pink-300 selection:text-rose-950 scroll-smooth">
      {/* Inject Google Fonts: Instrument Serif (Regular & Italic) + Barlow (200, 300, 400) */}
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Barlow:wght@200;300;400&family=Instrument+Serif:ital@0;1&display=swap');

        html {
          scroll-behavior: smooth;
          font-family: 'Barlow', sans-serif;
          font-weight: 300;
        }
        .font-serif {
          font-family: 'Instrument Serif', serif;
        }
        .font-sans {
          font-family: 'Barlow', sans-serif;
        }
      `}</style>

      {/* Global Confetti Celebration Overlay */}
      <ConfettiBurst
        active={confettiActive}
        onComplete={() => setConfettiActive(false)}
      />

      {/* Persistent Music Player ("Night Changes" - One Direction) */}
      <MusicPlayerWidget />

      {/* Floating Pastel Section Navigation Pill (Bottom Center) */}
      <nav
        aria-label="Navigasi Bagian"
        className="fixed bottom-4 left-1/2 -translate-x-1/2 z-40 bg-white/80 backdrop-blur-md border border-pink-200/90 shadow-lg shadow-pink-300/30 rounded-full px-3 py-1.5 flex items-center gap-1 sm:gap-2"
      >
        {[
          { href: '#hero', label: 'Beranda' },
          { href: '#celebration', label: 'Kue & 21 Alasan' },
          { href: '#memories', label: 'Kuis & Surat' },
          { href: '#future', label: 'Bucket List & Kapsul' }
        ].map((nav) => (
          <a
            key={nav.href}
            href={nav.href}
            className="text-[11px] sm:text-xs px-3 py-1.5 rounded-full text-rose-800 hover:bg-pink-100 hover:text-pink-600 transition-colors whitespace-nowrap"
          >
            {nav.label}
          </a>
        ))}
      </nav>

      {/* SECTION 1: Full-Screen Cosmic Pink Lake & Blossoms Hero */}
      <HeroSection />

      {/* SECTION 2: Interactive Cake, 21 Reasons, Wish Jar & Mini Gift Box */}
      <CelebrationSection triggerConfetti={triggerConfetti} />

      {/* SECTION 3: Quizzes, Timeline, Open When Envelopes & Tarot */}
      <MemoriesAndGamesSection triggerConfetti={triggerConfetti} />

      {/* SECTION 4: "21 Before 22" Bucket List & Time Capsule to Age 22 */}
      <FutureAndTimeCapsuleSection triggerConfetti={triggerConfetti} />

      {/* Footer */}
      <footer className="pb-24 pt-10 text-center px-4">
        <div className="max-w-md mx-auto space-y-2">
          <p className="font-serif italic text-2xl sm:text-3xl text-rose-900">
            Happy 21st Birthday, Bestie!
          </p>
          <p className="font-light text-xs text-rose-700/80">
            Dibuat dengan penuh cinta • 19 Desember 2026 • From: Your BestFriend
          </p>
        </div>
      </footer>
    </div>
  );
}

export default App;
