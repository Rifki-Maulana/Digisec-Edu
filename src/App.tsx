import React, { useState, useEffect } from "react";
import { 
  Shield, 
  Lock, 
  UserCheck, 
  BookOpen, 
  AlertTriangle, 
  CheckCircle, 
  HelpCircle, 
  Key, 
  BookMarked,
  Layers, 
  ExternalLink,
  ChevronRight, 
  Menu, 
  X, 
  RefreshCw, 
  Award,
  Download,
  AlertCircle,
  Eye,
  EyeOff
} from "lucide-react";

// Types
interface Flashcard {
  id: number;
  term: string;
  def: string;
  iconName: "Shield" | "Lock" | "AlertTriangle" | "Key" | "Layers" | "UserCheck";
}

interface MatchItem {
  id: string;
  text: string;
}

interface CaseStudy {
  id: number;
  title: string;
  scenario: string;
  options: { text: string; feedback: string; isBest: boolean }[];
}

interface Question {
  id: number;
  q: string;
  options: string[];
  correctIdx: number;
  explanation: string;
}

// Data definitions to keep file size lightweight while rich in text
const SUBJECT_OBJECTIVES = [
  "Menjelaskan berbagai bentuk ancaman umum terhadap keamanan digital (seperti phishing, malware, dan social engineering).",
  "Mengidentifikasi aspek perlindungan data pribadi dan implikasinya terhadap jejak digital aktif maupun pasif Anda.",
  "Menerapkan praktikalitas keamanan sandi yang tangguh serta mekanisme Multi-Factor Authentication (MFA).",
  "Menganalisis hukum keamanan siber di Indonesia berdasarkan UU PDP No. 27 Tahun 2022 dan UU ITE secara kritis."
];

const SUB_TOPICS = [
  {
    id: "materi-1",
    title: "Ancaman Keamanan Digital",
    short: "Phishing, Malware & SocMed",
    desc: "Memahami model serangan paling favorit oleh peretas siber di era modern.",
    concept: "Ancaman digital tidak selalu menggunakan perangkat lunak canggih. Sering kali peretas menargetkan kelemahan psikologis manusia (Social Engineering). Tiga ancaman utama meliputi:",
    bullets: [
      { t: "Phishing", d: "Penipuan bermodus menyamar sebagai institusi resmi (bank, kurir paket) lewat email atau chat untuk mencuri kata sandi dan data kartu kredit." },
      { t: "Malware & Ransomware", d: "Aplikasi jahat yang menginfeksi sistem untuk merusak, memata-matai PIN (keylogger), atau mengunci data demi tebusan uang." },
      { t: "Social Engineering", d: "Seni memanipulasi korban secara psikologis agar melakukan tindakan fatal (misal: memberikan kode OTP karena diarahkan secara tergesa-gesa)." }
    ],
    kasus: {
      judul: "Modus File .APK Kurir Paket & Undangan Nikah Palsu",
      detail: "Di Indonesia, terdapat gelombang kejahatan WhatsApp di mana pelaku mengirim file dengan deskripsi 'Foto Paket' atau 'Undangan Pernikahan' dengan ekstensi berkas .APK. Mahasiswa non-IT yang menginstalnya secara tidak langsung memberikan izin pembacaan SMS, sehingga pelaku dapat menyadap kode OTP bank dan menguras isi rekening secara instan."
    },
    visualType: "threat"
  },
  {
    id: "materi-2",
    title: "Privasi & Jejak Digital",
    short: "Digital Footprint & Data Pribadi",
    desc: "Menjelajahi bagaimana langkah kita di dunia maya meninggalkan bekas permanen.",
    concept: "Privasi adalah hak seseorang untuk mengontrol bagaimana informasi dirinya dikumpulkan dan diproses. Di era internet, privasi kita paling rentan bocor lewat Jejak Digital (Digital Footprint):",
    bullets: [
      { t: "Jejak Digital Aktif", d: "Segala data yang kita bagikan secara sadar, seperti mengunggah foto KTP, tiket penerbangan, curhatan pribadi di media sosial, atau ulasan lokasi." },
      { t: "Jejak Digital Pasif", d: "Data yang ditinggalkan secara tersembunyi tanpa sadar saat berselancar, meliputi alamat IP, cookies browser, riwayat pencarian, dan pelacakan lokasi latar belakang." },
      { t: "Bahaya Kebocoran Data", d: "Data gabungan (NIP, email, nomor HP) mempermudah kejahatan Social Engineering dan pendaftaran pinjaman online (pinjol) ilegal menggunakan data korban." }
    ],
    kasus: {
      judul: "Penyalahgunaan Foto KTP & Selfie Kredit Online",
      detail: "Sering kali pengguna secara lugu mengikuti tren kuis media sosial atau mengunggah swafoto (selfie) memegang KTP. Data ini dikumpulkan sindikat kriminal untuk melakukan registrasi layanan keuangan pinjol ilegal atas nama korban, menyebabkan reputasi kredit korban rusak dan diteror penagih utang."
    },
    visualType: "privacy"
  },
  {
    id: "materi-3",
    title: "Praktik Kata Sandi & MFA",
    short: "Password Strength & 2FA",
    desc: "Mendirikan benteng pertahanan utama untuk akun sensitif universitas dan personal.",
    concept: "Kunci pertahanan siber terkuat bergantung pada kombinasi kata sandi terstandarisasi dan autentikasi berlapis. Serangan otomatis (brute force) dapat membobol password lemah dalam hitungan detik.",
    bullets: [
      { t: "Ketangguhan Sandi (Password Strength)", d: "Gunakan kata sandi dengan panjang minimal 12 karakter yang memadukan huruf besar, huruf kecil, angka, serta simbol khusus. Hindari kata-kata kamus umum." },
      { t: "Multi-Factor Authentication (MFA/2FA)", d: "Lapisan keamanan ganda. Selain kata sandi, sistem meminta bukti kedua seperti kode OTP SMS, sidik jari, atau Generator Token Aplikasi (Google Authenticator)." },
      { t: "Password Manager", d: "Aplikasi pengelola kata sandi terenkripsi untuk menyimpan password unik berbeda-beda di setiap situs, mereduksi kebiasaan buruk password reuse." }
    ],
    kasus: {
      judul: "Kebocoran Password Massal Database Akademik",
      detail: "Banyak mahasiswa menggunakan sandi yang sama untuk akun kampus (Siakad), email, hingga game online (contoh: 'mahasiswa2026'). Ketika salah satu situs e-learning mengalami kebocoran data (data breach), peretas menggunakan kombinasi email dan sandi tersebut untuk membobol semua akun perbankan dan media sosial milik korban (Credential Stuffing)."
    },
    visualType: "password-meter"
  },
  {
    id: "materi-4",
    title: "Etika & Regulasi Indonesia",
    short: "UU PDP & UU ITE",
    desc: "Menjelajahi koridor hukum dan etika bermasyarakat digital di Nusantara.",
    concept: "Dunia digital Indonesia dipayungi oleh regulasi hukum yang tegas guna mendisiplinkan para pengguna internet dan penyedia platform agar menghargai kedaulatan data.",
    bullets: [
      { t: "UU No. 27 Tahun 2022 tentang PDP", d: "Menjamin hak subjek data untuk meminta penghapusan data pribadinya, melarang pengumpulan data tanpa persetujuan eksplisit, dan memberikan hukuman denda miliaran rupiah bagi pelaku penyalahgunaan data siber." },
      { t: "UU ITE (Informasi & Transaksi Elektronik)", d: "Mengatur sanksi atas akses ilegal terhadap komputer orang lain, transmisi data rahasia tanpa izin, doxxing, serta manipulasi data elektronik." },
      { t: "Etika Digital (Netiquette)", d: "Menghargai batas privasi orang lain dengan tidak melakukan oversharing rahasia teman, mengunggah foto anak di bawah umur tanpa izin, atau mengekspos foto KTP pihak lain." }
    ],
    kasus: {
      judul: "Denda Hukum Akibat Tindakan Doxxing",
      detail: "Kasus kemarahan pribadi yang diluapkan dengan doxxing (menyebarkan KTP, nomor WhatsApp pribadi, dan alamat tinggal lawan bicara di media sosial) dapat dijerat UU ITE Pasal 26 dan Pasal 32 dengan ancaman pidana penjara hingga 4 tahun atau denda materiil ratusan juta rupiah."
    },
    visualType: "laws"
  }
];

const FLASHCARDS: Flashcard[] = [
  { id: 1, term: "Phishing", def: "Metode penipuan online yang memancing korban mengklik link palsu untuk mencuri password/data kartu kredit.", iconName: "AlertTriangle" },
  { id: 2, term: "Malware", def: "Perangkat lunak berbahaya (virus, ransomware, trojan) yang sengaja dirancang untuk merusak sistem atau mencuri data.", iconName: "Shield" },
  { id: 3, term: "Social Engineering", def: "Teknik manipulasi psikologis memanfaatkan kepanikan/kepercayaan manusia untuk membocorkan informasi rahasia.", iconName: "UserCheck" },
  { id: 4, term: "VPN", def: "Virtual Private Network: Layanan enkripsi jalur lalu lintas internet Anda agar terlindung dari pengintai di Wi-Fi publik.", iconName: "Lock" },
  { id: 5, term: "MFA / 2FA", def: "Keamanan ganda mewajibkan verifikasi kedua (seperti OTP atau Sidik Jari) setelah memasukkan kata sandi.", iconName: "Key" },
  { id: 6, term: "Doxxing", def: "Penyebaran informasi sensitif seseorang (alamat, KTP, kontak) di internet tanpa izin untuk menakut-nakuti korban.", iconName: "Layers" }
];

const MATCH_THREATS: MatchItem[] = [
  { id: "t1", text: "Mengulangi kata sandi 'pascasarjana123' untuk semua portal internet." },
  { id: "t2", text: "SMS/WhatsApp tagihan fiktif melampirkan berkas format undangan .APK." },
  { id: "t3", text: "Mengirim foto boarding pass dan KTP dengan bangga saat lulus sidang skripsi." },
  { id: "t4", text: "Melakukan transaksi keuangan menggunakan jaringan Wi-Fi warung kopi bebas tanpa sandi." }
];

const MATCH_MITIGATIONS: MatchItem[] = [
  { id: "m1", text: "Menggunakan Password Manager dan mengaktifkan MFA/2FA di portal penting." },
  { id: "m2", text: "Segera menghapus pesan, tidak menginstal berkas acak di luar Play/App Store." },
  { id: "m3", text: "Menyarankan sensor informasi pribadi (NIK, Barcode tiket) sebelum diunggah." },
  { id: "m4", text: "Menyalakan VPN pribadi atau beralih menggunakan kuota data seluler seluler." }
];

// Map ancaman ke pencegahan yang benar (t1 -> m1, t2 -> m2, dst)
const MATCH_ANSWERS: { [key: string]: string } = {
  t1: "m1",
  t2: "m2",
  t3: "m3",
  t4: "m4"
};

const CASE_STUDIES: CaseStudy[] = [
  {
    id: 1,
    title: "Skenario 1: Pesan Paket WhatsApp Berformat Khas",
    scenario: "Anda sedang menunggu kiriman buku kuliah. Tiba-tiba masuk WhatsApp dari seseorang yang mengaku kurir, bertuliskan: 'Selamat siang kak, ini kiriman paket atas nama Anda sedang macet di gudang. Silakan instal aplikasi resi pelacakan untuk memproses ulang pengiriman.' Disertai berkas lampiran bernama 'Resi_Ekspedisi_32039.apk' berukuran 8 MB.",
    options: [
      {
        text: "Membuka berkas tersebut karena butuh buku paket kuliah segera sampai sebelum kuis esok hari.",
        feedback: "SALAH! Berkas berekstensi .APK tersebut adalah Trojan penyadap SMS yang akan mencuri OTP mobile banking dan akun media sosial Anda.",
        isBest: false
      },
      {
        text: "Mendiamkan kiriman berkas tersebut, lalu memverifikasi nomor resi asli lewat situs pelacak resmi jasa kurir terkait.",
        feedback: "BENAR! Ini adalah tindakan literasi yang sangat bijak. Memvalidasi nomor resi lewat situs resmi kurir menghindarkan Anda dari jebakan social engineering pelaku.",
        isBest: true
      },
      {
        text: "Menginstal berkas, jika handphone menampilkan peringatan bahaya, Anda menonaktifkan fitur Google Play Protect untuk memaksa instalasi.",
        feedback: "SALAH BESAR! Mematikan fitur proteksi merupakan jalan tercepat membiarkan virus siber mencuri seluruh isi data di smartphone Anda.",
        isBest: false
      }
    ]
  },
  {
    id: 2,
    title: "Skenario 2: Wi-Fi Hangat di Ruang Perpustakaan",
    scenario: "Anda sedang berada di perpustakaan umum kampus yang ramai dan membutuhkan login ke m-banking untuk mentransfer dana SPP semester. Anda melihat Wi-Fi publik tanpa proteksi sandi bernama 'Hotspot_Gratis_Perpus_A'.",
    options: [
      {
        text: "Langsung menyambung ke Wi-Fi gratis itu dan login demi kemudahan transaksi agar cepat selesai.",
        feedback: "SANGAT BERBAHAYA! Peretas bisa memasang perangkap 'Evil Twin/Man in the Middle' di sana untuk merekam seluruh nama pengguna dan password perbankan Anda saat berlalu lintas tanpa enkripsi.",
        isBest: false
      },
      {
        text: "Menyalakan sambungan VPN pribadi tepercaya sebelum membuka m-banking di Wi-Fi publik, atau lebih aman beralih langsung ke kuota internet seluler mandiri.",
        feedback: "BENAR & TERBAIK! Memprioritaskan data seluler sendiri atau mengaktifkan VPN saat terkoneksi ke jaringan umum mengaburkan dan mengamankan transmisi data digital Anda.",
        isBest: true
      },
      {
        text: "Bertanya ke mahasiswa sebelahnya, jika ia bisa mengakses internet di sana tanpa masalah, Anda menganggapnya 100% aman.",
        feedback: "KURANG TEPAT. Fakta bahwa orang lain tidak mengalami keanehan instan tidak membuktikan bahwa jalur lalu lintas jaringan bebas dari skenario penyadapan berkala.",
        isBest: false
      }
    ]
  }
];

const QUIZ_QUESTIONS: Question[] = [
  {
    id: 1,
    q: "Apa tindakan teraman saat menerima email dari 'Admin Siakad Kampus' yang meminta Anda segera memperbarui biodata diri melalui formulir digital di link eksternal karena akun Anda terancam ditangguhkan?",
    options: [
      "Mengklik link tersebut dan segera mengisi biodata pribadi beserta kata sandi lama.",
      "Melapor dan mengonfirmasi kebenaran informasi ke Biro Teknologi Kampus, serta mengabaikan tautan mencurigakan tersebut.",
      "Mengunggah formulir tersebut ke forum kelas untuk berdiskusi bersama teman.",
      "Mengisi formulir dengan data palsu agar peretas bingung."
    ],
    correctIdx: 1,
    explanation: "Email bermodus gawat darurat yang memaksa klik link eksternal adalah teknik Phishing yang khas. Langkah teraman adalah menangguhkan interaksi dan melakukan verifikasi ke pihak universitas resmi."
  },
  {
    id: 2,
    q: "Manakah pengertian paling tepat mengenai 'Jejak Digital Pasif' (Passive Digital Footprint)?",
    options: [
      "Unggahan foto lama Anda di media sosial yang sengaja di-arsip agar tidak bisa dilihat publik.",
      "Komentar santun yang Anda berikan pada video akademis dosen di YouTube.",
      "Rekaman data yang tertinggal tanpa kendali penuh Anda saat berselancar, seperti alamat IP, pelacakan cookies, dan detektor lokasi satelit.",
      "Surat resmi elektronik yang Anda kirim ke instansi pemerintah daerah."
    ],
    correctIdx: 2,
    explanation: "Jejak digital pasif terkumpul tanpa disadari pengguna di balik layar ketika menjelajahi internet, seperti analitik penjelajahan, alamat IP, dan sejarah geolokasi perangkat."
  },
  {
    id: 3,
    q: "Mengapa mengaktifkan Multi-Factor Authentication (MFA / 2FA) sangat penting bagi akun-akun krusial?",
    options: [
      "MFA mempercepat proses login pengguna tanpa memerlukan kata sandi utama.",
      "MFA menyediakan pertahanan lapis ganda, sehingga jika password utama bocor, peretas tetap tidak bisa mengakses akun tanpa syarat verifikasi kedua (seperti token OTP).",
      "MFA dapat mengurangi persentase kuota data dalam penggunaan akun.",
      "MFA secara otomatis membersihkan malware di dalam ponsel secara langsung."
    ],
    correctIdx: 1,
    explanation: "MFA menyulitkan peretas karena mereka membutuhkan pintu gerbang kedua yang dinamis, seperti kode OTP di smartphone pribadi korban atau data biometrik autentik."
  },
  {
    id: 4,
    q: "Salah satu hak subjek data pribadi yang dilindungi secara hukum dalam UU Pelindungan Data Pribadi (UU PDP) No. 27 Tahun 2022 di Indonesia adalah...",
    options: [
      "Hak untuk melarang orang lain membuat akun media sosial di internet.",
      "Hak untuk mengakhiri pemrosesan, menarik kembali persetujuan, serta menuntut pemusnahan data pribadinya yang dikelola pihak operator dengan dasar sah.",
      "Hak untuk bebas mengakses database instansi kepolisian sesuka hati.",
      "Hak meminta kompensasi uang tunai bulanan dari platform media sosial luar negeri."
    ],
    correctIdx: 1,
    explanation: "UU PDP menyatakan pemilik data memiliki hak kedaulatan untuk membatasi, memperbarui, mengeksport, menghentikan, atau menghapus data sensitif mereka dari daftar kendali operator platform."
  },
  {
    id: 5,
    q: "Apabila kata sandi Wi-Fi rumah Anda bernilai sangat lemah (misal: '12345678'), kerawanan kejahatan utama apa yang dapat menimpa keluarga Anda?",
    options: [
      "Sinyal Wi-Fi akan berubah warna secara drastis dari biru menjadi merah.",
      "Komputer akan meledak karena korsleting daya listrik tinggi.",
      "Peretas di luar rumah dapat menyusup ke jalur sirkulasi data Wi-Fi, menguping data yang dikirim tanpa enkripsi, atau menggunakan internet Anda demi tindakan kriminal.",
      "Tagihan bulanan penyedia jasa internet akan dipotong sepihak oleh sistem."
    ],
    correctIdx: 2,
    explanation: "Sandi jaringan nirkabel lemah mempermudah peretasan Wi-Fi secara brute-force. Setelah menyusup ke jaringan internal, pelaku bisa melakukan penyadapan lalu lintas siber perangkat-perangkat dalam rumah."
  }
];

const REFERENSI_LIST = [
  { nama: "UU PDP No. 27 Tahun 2022", lembaga: "Dewan Perwakilan Rakyat & Presiden RI", kegunaan: "Regulasi tertinggi yang mengaturnya pelindungan data warga dari penyalahgunaan korporasi maupun individu di wilayah Indonesia.", link: "https://www.dpr.go.id" },
  { nama: "Badan Siber dan Sandi Negara (BSSN)", lembaga: "Lembaga Pemerintah RI", kegunaan: "Menyajikan panduan teknis standar pengamanan informasi nasional serta pelaporan insiden peretasan sistem elektronik.", link: "https://bssn.go.id" },
  { nama: "Kementerian Komunikasi dan Informatika (Kominfo)", lembaga: "Kementerian Pemerintah RI", kegunaan: "Meluncurkan program literasi digital nasional, mengawasi kepatuhan sertifikat PSE, dan menangani pemblokiran konten merusak.", link: "https://kominfo.go.id" },
  { nama: "OWASP Top Ten project", lembaga: "Global Security Community", kegunaan: "Menyediakan pemetaan 10 kerentanan keamanan siber krusial di dunia teknologi perangkat lunak sebagai panduan mitigasi global.", link: "https://owasp.org" }
];

export default function App() {
  const [activeTab, setActiveTab] = useState<string>("pembuka");
  const [sidebarOpen, setSidebarOpen] = useState<boolean>(false);
  
  // Progress state
  const [completedTopics, setCompletedTopics] = useState<string[]>([]);
  
  // Interactive password checker state
  const [passwordToTest, setPasswordToTest] = useState<string>("");
  const [showPassword, setShowPassword] = useState<boolean>(false);
  
  // Flashcards state
  const [flippedCards, setFlippedCards] = useState<number[]>([]);
  
  // Drag and Drop (click simulation for high interactive mobile support)
  const [selectedThreat, setSelectedThreat] = useState<string | null>(null);
  const [pairsMatched, setPairsMatched] = useState<{ [threatId: string]: string }>({});
  const [pairingFeedback, setPairingFeedback] = useState<string>("");

  // Case studies state
  const [caseChoices, setCaseChoices] = useState<{ [caseId: number]: number }>({});

  // Quiz state
  const [quizAnswers, setQuizAnswers] = useState<{ [qId: number]: number }>({});
  const [quizSubmitted, setQuizSubmitted] = useState<boolean>(false);
  const [quizScore, setQuizScore] = useState<number>(0);

  // Mark a topic as completed
  const toggleTopicCompletion = (id: string) => {
    if (completedTopics.includes(id)) {
      setCompletedTopics(completedTopics.filter(t => t !== id));
    } else {
      setCompletedTopics([...completedTopics, id]);
    }
  };

  // Calculat progress percent
  const calculateProgress = () => {
    // Total components to complete: 4 subtopics + drag_and_drop + case_studies + quiz = 7 components
    let totalItems = 7;
    let finishedCount = completedTopics.length; // Max 4
    
    if (Object.keys(pairsMatched).length === MATCH_THREATS.length) {
      finishedCount += 1;
    }
    if (Object.keys(caseChoices).length === CASE_STUDIES.length) {
      finishedCount += 1;
    }
    if (quizSubmitted) {
      finishedCount += 1;
    }
    
    return Math.min(Math.round((finishedCount / totalItems) * 100), 100);
  };

  // Real-time password checker logic
  const checkPasswordStrength = (pass: string) => {
    if (!pass) return { score: 0, text: "Kosong", color: "bg-slate-700", feedback: [] };
    
    let score = 0;
    const feedback: string[] = [];
    
    if (pass.length >= 12) {
      score += 1;
    } else {
      feedback.push("Minimal panjang sandi disarankan 12 karakter oleh OWASP.");
    }
    
    if (/[A-Z]/.test(pass) && /[a-z]/.test(pass)) {
      score += 1;
    } else {
      feedback.push("Kombinasikan huruf besar (A-Z) dan kecil (a-z).");
    }
    
    if (/[0-9]/.test(pass)) {
      score += 1;
    } else {
      feedback.push("Tambahkan minimal satu angka (0-9).");
    }
    
    if (/[^A-Za-z0-9]/.test(pass)) {
      score += 1;
    } else {
      feedback.push("Gunakan simbol khusus (contoh: @, #, $, %, !).");
    }

    let text = "Sangat Lemah ❌";
    let color = "bg-red-500 shadow-red-500/50";
    if (score === 2) {
      text = "Cukup Lemah ⚠️";
      color = "bg-orange-500 shadow-orange-500/50";
    } else if (score === 3) {
      text = "Sedang / Layak 👍";
      color = "bg-amber-500 shadow-amber-500/50";
    } else if (score === 4) {
      text = "Sangat Tangguh 🔥";
      color = "bg-teal-500 shadow-teal-500/50";
    }

    return { score, text, color, feedback };
  };

  const passwordResult = checkPasswordStrength(passwordToTest);

  // Flashcards flip handler
  const handleCardClick = (id: number) => {
    if (flippedCards.includes(id)) {
      setFlippedCards(flippedCards.filter(cId => cId !== id));
    } else {
      setFlippedCards([...flippedCards, id]);
    }
  };

  // Drag and drop / Click matching handler
  const selectThreatItem = (tId: string) => {
    if (pairsMatched[tId]) return; // Alreayed matched
    setSelectedThreat(tId);
    setPairingFeedback("Pilih pencegahan yang paling tepat di kolom sebelah kanan untuk ancaman ini.");
  };

  const selectMitigationItem = (mId: string) => {
    if (!selectedThreat) {
      setPairingFeedback("Silakan klik salah satu Ancaman di kolom kiri terlebih dahulu.");
      return;
    }
    
    const correctMitigationId = MATCH_ANSWERS[selectedThreat];
    
    if (correctMitigationId === mId) {
      setPairsMatched(prev => ({ ...prev, [selectedThreat]: mId }));
      setPairingFeedback("Sempurna! Kombinasi kecocokan ini tepat.");
      setSelectedThreat(null);
    } else {
      setPairingFeedback("Maaf, tindakan perlindungan tersebut kurang tepat untuk memitigasi bahaya tersebut. Coba lagi.");
    }
  };

  const resetPairingGame = () => {
    setPairsMatched({});
    setSelectedThreat(null);
    setPairingFeedback("");
  };

  // Submit Quiz
  const handleSubmitQuiz = () => {
    let score = 0;
    QUIZ_QUESTIONS.forEach(q => {
      if (quizAnswers[q.id] === q.correctIdx) {
        score += 20;
      }
    });
    setQuizScore(score);
    setQuizSubmitted(true);
  };

  const resetQuiz = () => {
    setQuizAnswers({});
    setQuizSubmitted(false);
    setQuizScore(0);
  };

  // Single HTML Export Generator
  const generateAndDownloadHTML = () => {
    const htmlTemplate = `<!DOCTYPE html>
<html lang="id">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Media Ajar: Keamanan dan Privasi Digital</title>
    <!-- Tailwind CSS Play CDN -->
    <script src="https://cdn.tailwindcss.com"></script>
    <link href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700&family=Space+Grotesk:wght@600;700&display=swap" rel="stylesheet">
    <style>
        body { font-family: 'Inter', sans-serif; }
        h1, h2, h3 { font-family: 'Space Grotesk', sans-serif; }
        .perspective-1000 { perspective: 1000px; }
        .transform-style-3d { transform-style: preserve-3d; }
        .backface-hidden { backface-visibility: hidden; }
        .rotate-y-180 { transform: rotateY(180deg); }
    </style>
    <script>
        tailwind.config = {
            theme: {
                extend: {
                    colors: {
                        brand: {
                            50: '#f0fbfb',
                            500: '#14b8a6',
                            600: '#0d9488',
                            700: '#0f766e',
                            850: '#0b4642',
                            900: '#134e4a',
                            950: '#042f2e'
                        }
                    }
                }
            }
        }
    </script>
</head>
<body class="bg-[#0b1329] text-gray-100 min-h-screen">
    <!-- TOP BAR -->
    <header class="sticky top-0 z-40 bg-[#0f172a]/95 backdrop-blur border-b border-teal-500/20 px-6 py-4 flex justify-between items-center">
        <div class="flex items-center space-x-3">
            <div class="p-2 bg-teal-500/10 rounded-lg text-teal-400">
                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg>
            </div>
            <div>
                <h1 class="font-bold text-teal-400 tracking-tight text-lg">Keamanan & Privasi Digital</h1>
                <p class="text-xs text-gray-400">Literasi Dasar S1 Universitas</p>
            </div>
        </div>
        <div class="text-xs bg-teal-500/10 text-teal-300 border border-teal-500/20 px-3 py-1.5 rounded-full font-mono">
            Bahan Ajar Mandiri Offline
        </div>
    </header>

    <main class="max-w-6xl mx-auto px-4 py-8">
        
        <!-- INTRO HERO -->
        <section class="bg-gradient-to-br from-[#121c38] to-[#0e162d] rounded-2xl border border-teal-500/10 p-8 mb-8 text-center md:text-left relative overflow-hidden">
            <div class="relative z-10">
                <span class="px-3 py-1 bg-teal-500/10 text-teal-400 rounded-full text-xs font-mono border border-teal-500/20">TOPIK UTAMA MATAKULIAH</span>
                <h2 class="text-3xl md:text-4xl font-bold mt-3 text-white">Menjaga Kedaulatan Diri di Ekosistem Maya</h2>
                <p class="text-gray-300 mt-3 max-w-3xl text-sm leading-relaxed">
                    Era kecerdasan buatan dan integrasi siber menuntut kita menguasai literasi perlindungan privasi. Keamanan digital bukan sekadar wacana teknis tim IT, melainkan keterampilan proteksi diri wajib bagi seluruh mahasiswa seluruh kejuruan.
                </p>
                <div class="mt-6">
                    <h3 class="font-bold text-teal-400 text-sm tracking-wider uppercase mb-3">Tujuan Instruksional Pembelajaran :</h3>
                    <ul class="space-y-2 text-sm text-gray-300">
                        <li class="flex items-start"><span class="text-teal-400 mr-2">✓</span> Menjelaskan bentuk manipulasi ancaman digital (Phishing, Malware, Soc-Eng).</li>
                        <li class="flex items-start"><span class="text-teal-400 mr-2">✓</span> Mengidentifikasi anatomi kebocoran jejak digital di ranah publik daring.</li>
                        <li class="flex items-start"><span class="text-teal-400 mr-2">✓</span> Menerapkan standar password sandi tangguh & implementasi MFA di portal akademik.</li>
                        <li class="flex items-start"><span class="text-teal-400 mr-2">✓</span> Mematuhi etika bersosial media sesuai UU PDP 2022 dan UU ITE di Indonesia.</li>
                    </ul>
                </div>
            </div>
        </section>

        <!-- SUB TOPICS (GRID) -->
        <h2 class="text-2xl font-bold text-white mb-6 flex items-center gap-2 border-b border-teal-500/20 pb-2">
            <svg class="text-teal-400" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"></path><path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"></path></svg>
            Modul Pembelajaran Utama
        </h2>

        <div class="grid grid-cols-1 md:grid-cols-2 gap-6 mb-12">
            <!-- TOPIC 1 -->
            <div class="bg-[#121c38]/60 p-6 rounded-xl border border-teal-500/10">
                <span class="text-xs text-teal-400 font-mono tracking-wider font-semibold uppercase">Modul 1</span>
                <h3 class="font-bold text-lg text-white mt-1">Ancaman Keamanan Digital</h3>
                <p class="text-sm text-gray-300 mt-2">Dunia internet menyandarkan bahaya pada kecerobohan pengguna. Skema utama meliputi:</p>
                <ul class="text-xs text-gray-400 mt-3 space-y-2">
                    <li><strong class="text-teal-400">Phishing:</strong> Pemancingan link tiruan untuk menyusup login.</li>
                    <li><strong class="text-teal-400">Malware APK:</strong> Aplikasi ilegal penyadap OTP (Contoh: Berkas undangan pernikahan palsu berkedok APK gratis).</li>
                    <li><strong class="text-teal-400">Social Engineering:</strong> Seni mengelabui emosi korban secara instan.</li>
                </ul>
            </div>

            <!-- TOPIC 2 -->
            <div class="bg-[#121c38]/60 p-6 rounded-xl border border-teal-500/10">
                <span class="text-xs text-teal-400 font-mono tracking-wider font-semibold uppercase">Modul 2</span>
                <h3 class="font-bold text-lg text-white mt-1">Privasi & Jejak Digital</h3>
                <p class="text-sm text-gray-300 mt-2">Kebiasaan berbagi data meninggalkan tabungan jejak di internet secara permanen:</p>
                <ul class="text-xs text-gray-400 mt-3 space-y-2">
                    <li><strong class="text-teal-400">Jejak Aktif:</strong> Foto diri memegang KTP, geotag liburan instan, posting biodata.</li>
                    <li><strong class="text-teal-400">Jejak Pasif:</strong> Alamat IP, cookies browser, log history wifi kafe.</li>
                    <li><strong class="text-teal-400">Risiko:</strong> Rekaman tersebut dipanen mafia pinjol ilegal untuk pendaftaran akun fiktif atas nama korban.</li>
                </ul>
            </div>

            <!-- TOPIC 3 -->
            <div class="bg-[#121c38]/60 p-6 rounded-xl border border-teal-500/10">
                <span class="text-xs text-teal-400 font-mono tracking-wider font-semibold uppercase">Modul 3</span>
                <h3 class="font-bold text-lg text-white mt-1">Sandi Mandiri & Sistem MFA</h3>
                <p class="text-sm text-gray-300 mt-2">Pertahanan lapis terluar bergantung pada bagaimana taktik password Anda bekerja:</p>
                <div class="mt-3 p-3 bg-[#0a1124] rounded border border-teal-500/20 text-xs">
                    <p class="text-gray-300"><strong class="text-yellow-400">Uji Password Anda secara lokal:</strong></p>
                    <input type="text" id="offlinePwd" oninput="testStrength()" placeholder="Ketik kata sandi..." class="mt-2 w-full p-2 bg-slate-800 rounded border border-slate-700 text-white font-mono text-xs outline-none focus:border-teal-500">
                    <div id="pwFeedback" class="mt-1.5 text-teal-400 font-semibold font-mono">Status: Kosong</div>
                </div>
            </div>

            <!-- TOPIC 4 -->
            <div class="bg-[#121c38]/60 p-6 rounded-xl border border-teal-500/10">
                <span class="text-xs text-teal-400 font-mono tracking-wider font-semibold uppercase">Modul 4</span>
                <h3 class="font-bold text-lg text-white mt-1">Etika & Regulasi Hukum PDP</h3>
                <p class="text-sm text-gray-300 mt-2">Indonesia memayungi sanksi hukum pelanggaran siber secara ketat:</p>
                <ul class="text-xs text-gray-400 mt-3 space-y-2">
                    <li><strong class="text-teal-400">UU PDP No. 27 Tahun 2022:</strong> Memberikan kedaulatan warga mengajukan penuntutan penghapusan log data pribadi di korporat mana pun.</li>
                    <li><strong class="text-teal-400">Denda Pidana Doxxing:</strong> Menyebarkan KTP atau nomor pribadi seteru sosial media dapat dipidana penjara hingga 4 tahun di bawah UU ITE.</li>
                </ul>
            </div>
        </div>

        <!-- ACTIVITY PARTION -->
        <h2 class="text-2xl font-bold text-white mb-6 flex items-center gap-2 border-b border-teal-500/20 pb-2">
            <svg class="text-teal-400" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polygon points="5 3 19 12 5 21 5 3"></polygon></svg>
            Aktivitas Interaktif Pembelajaran
        </h2>

        <!-- FLASHCARDS FLIP JS -->
        <div class="bg-[#121c38]/60 p-6 rounded-2xl border border-teal-500/10 mb-8">
            <h3 class="font-bold text-lg text-teal-300 mb-4">Aktivitas 1: Flashcards Istilah Siber (Klik untuk membalik)</h3>
            <div class="grid grid-cols-1 sm:grid-cols-3 gap-4">
                
                <div class="bg-[#0b1329] p-4 rounded-xl shadow-lg border border-teal-500/20 cursor-pointer h-36 relative flex flex-col justify-center items-center text-center overflow-hidden" onclick="flipCard('fc1')">
                    <div id="fc1-front" class="absolute inset-0 p-4 flex flex-col justify-center items-center">
                        <strong class="text-teal-400 text-lg">Phishing</strong>
                        <span class="text-[10px] text-gray-400 mt-2">(Klik Detail)</span>
                    </div>
                    <div id="fc1-back" class="absolute inset-0 p-3 bg-teal-950/90 text-teal-200 text-xs flex justify-center items-center hidden">
                        Penipuan mengatasnamakan instansi resmi demi merebut data login & akun uang korban.
                    </div>
                </div>

                <div class="bg-[#0b1329] p-4 rounded-xl shadow-lg border border-teal-500/20 cursor-pointer h-36 relative flex flex-col justify-center items-center text-center overflow-hidden" onclick="flipCard('fc2')">
                    <div id="fc2-front" class="absolute inset-0 p-4 flex flex-col justify-center items-center">
                        <strong class="text-teal-400 text-lg">Malware</strong>
                        <span class="text-[10px] text-gray-400 mt-2">(Klik Detail)</span>
                    </div>
                    <div id="fc2-back" class="absolute inset-0 p-3 bg-teal-950/90 text-teal-200 text-xs flex justify-center items-center hidden">
                        Perangkat liar merusak sistem siber atau menyadap diam-diam (keylogger).
                    </div>
                </div>

                <div class="bg-[#0b1329] p-4 rounded-xl shadow-lg border border-teal-500/20 cursor-pointer h-36 relative flex flex-col justify-center items-center text-center overflow-hidden" onclick="flipCard('fc3')">
                    <div id="fc3-front" class="absolute inset-0 p-4 flex flex-col justify-center items-center">
                        <strong class="text-teal-400 text-lg">Doxxing</strong>
                        <span class="text-[10px] text-gray-400 mt-2">(Klik Detail)</span>
                    </div>
                    <div id="fc3-back" class="absolute inset-0 p-3 bg-teal-950/90 text-teal-200 text-xs flex justify-center items-center hidden">
                        Publikasi data pribadi (NIK, SMS, Foto, Alamat) seseorang tanpa izin untuk melecehkannya.
                    </div>
                </div>

            </div>
        </div>

        <!-- OFFLINE QUIZ -->
        <div class="bg-[#121c38]/60 p-6 rounded-2xl border border-teal-500/10 mb-8">
            <h3 class="font-bold text-lg text-teal-300 mb-2">Evaluasi Akhir Soal Mandiri</h3>
            <p class="text-xs text-gray-400 mb-6">Uji pemahaman digital Anda secara komprehensif.</p>
            
            <div id="quiz-block" class="space-y-6">
                <!-- Q1 -->
                <div class="border-b border-teal-500/10 pb-4">
                    <p class="text-sm font-semibold text-white">1. Modus peretas menyamar sebagai pihak expedisi kurir yang mewajibkan Anda membuka berkas .APK merupakan tindakan siber kategori apa?</p>
                    <div class="mt-2 space-y-1.5 text-xs text-gray-300">
                        <label class="block"><input type="radio" name="q1" value="0" class="mr-2"> Pembelian online gagal</label>
                        <label class="block"><input type="radio" name="q1" value="1" class="mr-2"> Phishing, Malware & Social Engineering gabungan</label>
                        <label class="block"><input type="radio" name="q1" value="2" class="mr-2"> Pemblokiran sinyal handphone</label>
                    </div>
                </div>

                <!-- Q2 -->
                <div class="border-b border-teal-500/10 pb-4">
                    <p class="text-sm font-semibold text-white">2. Mengapa dilarang berswafoto memasang gambar KTP asli tanpa pelindung sensor coretan di media daring?</p>
                    <div class="mt-2 space-y-1.5 text-xs text-gray-300">
                        <label class="block"><input type="radio" name="q2" value="0" class="mr-2"> Menyebabkan sensor kamera rusak</label>
                        <label class="block"><input type="radio" name="q2" value="1" class="mr-2"> Menghindari akun dibekukan otomatis</label>
                        <label class="block"><input type="radio" name="q2" value="2" class="mr-2"> Mencegah kejahatan pencurian identitas pendaftaran pinjol ilegal fiktif</label>
                    </div>
                </div>
            </div>

            <button onclick="gradeQuiz()" class="mt-6 px-6 py-2.5 bg-teal-500 text-[#0b1329] font-bold text-xs rounded-lg hover:bg-teal-400">Kirim Penilaian</button>
            <div id="quizResults" class="mt-4 p-4 rounded bg-[#0b1329] border border-teal-500/30 hidden text-sm"></div>
        </div>

        <!-- REFERENCES LIST -->
        <h2 class="text-xl font-bold text-white mb-4">Daftar Referensi Utama</h2>
        <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div class="p-4 bg-slate-900 rounded-lg text-xs leading-relaxed border border-slate-800">
                <strong class="text-teal-400">Undang-Undang PDP No. 27 Tahun 2022</strong>
                <p class="text-gray-400 mt-1">Undang-undangan kedaulatan data di area Indonesia guna mengatur pertanggungjawaban PSE publik maupun privat.</p>
            </div>
            <div class="p-4 bg-slate-900 rounded-lg text-xs leading-relaxed border border-slate-800">
                <strong class="text-teal-400">Badan Siber dan Sandi Negara (BSSN)</strong>
                <p class="text-gray-400 mt-1">Situs rujukan pemerintah untuk panduan insiden insulasi kebocoran data siber nasional.</p>
            </div>
        </div>

    </main>

    <footer class="bg-[#050b18] border-t border-teal-500/10 py-6 text-center text-xs text-gray-500 mt-12">
        <p>© 2026 Universitas Literasi Dasar. Seluruh hak cipta dilindungi.</p>
    </footer>

    <script>
        function testStrength() {
            var val = document.getElementById('offlinePwd').value;
            var feedback = document.getElementById('pwFeedback');
            if(!val) {
                feedback.innerHTML = "Status: Kosong";
                feedback.className = "mt-1.5 text-gray-500 font-semibold font-mono";
                return;
            }
            var score = 0;
            if(val.length >= 10) score++;
            if(/[A-Z]/.test(val) && /[a-z]/.test(val)) score++;
            if(/[0-9]/.test(val)) score++;
            if(/[^A-Za-z0-9]/.test(val)) score++;

            if(score <= 1) {
                feedback.innerHTML = "Sangat Lemah ❌";
                feedback.className = "mt-1.5 text-red-500 font-semibold font-mono";
            } else if(score == 2) {
                feedback.innerHTML = "Cukup Kuat ⚠️";
                feedback.className = "mt-1.5 text-yellow-500 font-semibold font-mono";
            } else {
                feedback.innerHTML = "Sangat Kuat 🔥";
                feedback.className = "mt-1.5 text-teal-400 font-semibold font-mono";
            }
        }

        function flipCard(cardId) {
            var front = document.getElementById(cardId + '-front');
            var back = document.getElementById(cardId + '-back');
            if (back.classList.contains('hidden')) {
                back.classList.remove('hidden');
                front.classList.add('hidden');
            } else {
                back.classList.add('hidden');
                front.classList.remove('hidden');
            }
        }

        function gradeQuiz() {
            var q1 = document.querySelector('input[name="q1"]:checked');
            var q2 = document.querySelector('input[name="q2"]:checked');
            if(!q1 || !q2) {
                alert('Silakan jawab semua soal yang tersedia');
                return;
            }
            var resultBox = document.getElementById('quizResults');
            var score = 0;
            var note = "";

            if (q1.value == "1") score += 50;
            if (q2.value == "2") score += 50;

            if(score == 100) {
                note = "Hebat! Skor Anda Sempurna. Anda memiliki bekal literasi keamanan siber yang jempolan.";
            } else {
                note = "Skor Anda: " + score + "/100. Disarankan untuk menelaah kembali materi perlindungan digital di atas.";
            }

            resultBox.innerHTML = "<p class='font-bold text-teal-400'>Hasil Evaluasi:</p><p class='mt-2 text-white'>" + note + "</p><p class='text-xs text-gray-400 mt-2'>Pembahasan:<br>Soal 1: Modus .APK kurir merupakan perpaduan phishing memancing korban, social engineering memanipulasi, dan malware mendistribusikan kode jahat gratis.<br>Soal 2: NIK dan foto KTP sangat rawan diduplikasi untuk pinjaman daring tanpa izin.</p>";
            resultBox.classList.remove('hidden');
        }
    </script>
</body>
</html>`;

    const blob = new Blob([htmlTemplate], { type: "text/html" });
    const link = document.createElement("a");
    link.href = URL.createObjectURL(blob);
    link.download = "Bahan_Ajar_Keamanan_Digital.html";
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div className="bg-[#0b1224] text-slate-100 min-h-screen font-sans antialiased overflow-x-hidden selection:bg-teal-500 selection:text-teal-950">
      
      {/* HEADER SECTION (Sticky Global Banner) */}
      <header className="sticky top-0 z-50 bg-[#080d1a]/90 backdrop-blur-md border-b border-teal-500/20 px-4 md:px-8 py-3.5 flex justify-between items-center transition-all duration-300">
        <div className="flex items-center space-x-3">
          <div className="p-2.5 bg-teal-500/10 rounded-xl text-teal-400 border border-teal-500/20 shadow-inner">
            <Shield className="w-5.3 h-5.3 animate-pulse" />
          </div>
          <div>
            <h1 className="font-display font-black text-transparent bg-clip-text bg-gradient-to-r from-teal-400 to-emerald-300 text-lg md:text-xl tracking-tight">
              Keamanan & Privasi Digital
            </h1>
            <p className="text-[10px] md:text-xs text-slate-400 tracking-wide font-medium">
              Bahan Ajar Interaktif / Literasi Dasar S1 Universitas
            </p>
          </div>
        </div>

        {/* Desktop Header Actions */}
        <div className="hidden lg:flex items-center space-x-4">
          {/* Progress widget inside header */}
          <div className="flex items-center space-x-3 bg-slate-900/60 border border-slate-800 rounded-full py-1.5 px-4">
            <div className="text-right">
              <p className="text-[9px] text-slate-400 uppercase font-mono font-bold leading-none">PROGRES BELAJAR</p>
              <p className="text-xs font-bold text-teal-400 leading-none mt-1">{calculateProgress()}% Selesai</p>
            </div>
            <div className="w-16 bg-slate-800 rounded-full h-1.5 overflow-hidden">
              <div 
                className="bg-teal-400 h-full rounded-full transition-all duration-500 ease-out" 
                style={{ width: `${calculateProgress()}%` }}
              ></div>
            </div>
          </div>

          <button 
            id="btn-export-top"
            onClick={generateAndDownloadHTML}
            className="flex items-center gap-1.5 px-3 py-1.5 bg-teal-500/10 text-teal-400 hover:bg-teal-500/20 border border-teal-500/30 rounded-lg text-xs font-semibold cursor-pointer transition-colors"
          >
            <Download className="w-3.5 h-3.5" />
            <span>Ekspor HTML Offline</span>
          </button>
        </div>

        {/* Mobile menu toggle */}
        <div className="flex items-center gap-2 lg:hidden">
          <button 
            onClick={generateAndDownloadHTML}
            className="p-2 bg-teal-500/10 text-teal-400 border border-teal-500/20 rounded-lg"
            title="Ekspor HTML"
          >
            <Download className="w-4 h-4" />
          </button>
          <button 
            id="mobile-nav-toggle"
            onClick={() => setSidebarOpen(!sidebarOpen)}
            className="p-2 bg-slate-900 border border-slate-800 rounded-lg text-slate-300 hover:text-white"
          >
            {sidebarOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </header>

      {/* BODY WRAPPER: SIDEBAR + MAIN CONTENT */}
      <div className="flex max-w-7xl mx-auto relative min-h-[calc(100vh-69px)]">
        
        {/* SIDE CONSTRAINED NAVIGATION */}
        <aside className={`
          fixed lg:sticky top-[69px] bottom-0 left-0 z-40 w-64 lg:w-72 bg-[#090e1c] border-r border-slate-800/60 p-6 flex flex-col justify-between overflow-y-auto transform transition-transform duration-300 lg:transform-none
          ${sidebarOpen ? "translate-x-0" : "-translate-x-full lg:translate-x-0"}
        `}>
          <div className="space-y-6">
            <div>
              <p className="text-[10px] text-slate-500 uppercase tracking-widest font-mono font-bold">Navigasi Silabus</p>
              <div className="mt-3 space-y-1">
                
                {/* Intro Menu */}
                <button
                  id="nav-pembuka"
                  onClick={() => { setActiveTab("pembuka"); setSidebarOpen(false); }}
                  className={`w-full flex items-center justify-between text-left p-2.5 rounded-lg text-xs font-semibold cursor-pointer tracking-tight transition-all
                    ${activeTab === "pembuka" 
                      ? "bg-teal-500/15 text-teal-400 border-l-2 border-teal-500" 
                      : "text-slate-400 hover:text-slate-200 hover:bg-slate-900"}
                  `}
                >
                  <span className="flex items-center gap-2">
                    <BookOpen className="w-4 h-4 text-teal-500" />
                    Halaman Pembuka
                  </span>
                  <CheckCircle className={`w-3.5 h-3.5 text-teal-500 ${completedTopics.includes("pembuka") ? "opacity-100" : "opacity-10"}`} />
                </button>

                {/* Sub topics Section */}
                <span className="block pt-4 pb-1 text-[10px] text-slate-500 uppercase tracking-widest font-mono font-bold">Materi Pembelajaran</span>
                {SUB_TOPICS.map((topic, idx) => {
                  const isCurrent = activeTab === topic.id;
                  const isFinished = completedTopics.includes(topic.id);
                  return (
                    <button
                      id={`nav-${topic.id}`}
                      key={topic.id}
                      onClick={() => { setActiveTab(topic.id); setSidebarOpen(false); }}
                      className={`w-full flex items-center justify-between text-left p-2.5 rounded-lg text-xs font-semibold cursor-pointer tracking-tight transition-all
                        ${isCurrent 
                          ? "bg-teal-500/15 text-teal-400 border-l-2 border-teal-500" 
                          : "text-slate-400 hover:text-slate-200 hover:bg-slate-900"}
                      `}
                    >
                      <span className="flex items-start gap-2 max-w-[85%]">
                        <span className="mt-0.5 text-[10px] font-mono bg-slate-800 text-slate-400 w-4 h-4 rounded flex items-center justify-center shrink-0">
                          {idx + 1}
                        </span>
                        <span className="truncate leading-tight">{topic.title}</span>
                      </span>
                      <CheckCircle className={`w-3.5 h-3.5 text-teal-500 shrink-0 ${isFinished ? "opacity-100" : "opacity-15"}`} />
                    </button>
                  );
                })}

                {/* Activities Menu */}
                <span className="block pt-4 pb-1 text-[10px] text-slate-500 uppercase tracking-widest font-mono font-bold">Uji Kemampuan</span>
                <button
                  id="nav-aktivitas"
                  onClick={() => { setActiveTab("aktivitas"); setSidebarOpen(false); }}
                  className={`w-full flex items-center justify-between text-left p-2.5 rounded-lg text-xs font-semibold cursor-pointer tracking-tight transition-all
                    ${activeTab === "aktivitas" 
                      ? "bg-teal-500/15 text-teal-400 border-l-2 border-teal-500" 
                      : "text-slate-400 hover:text-slate-200 hover:bg-slate-900"}
                  `}
                >
                  <span className="flex items-center gap-2">
                    <Layers className="w-4 h-4 text-emerald-400" />
                    Aktivitas Interaktif
                  </span>
                  <CheckCircle className={`w-3.5 h-3.5 text-teal-500 ${Object.keys(pairsMatched).length === MATCH_THREATS.length && Object.keys(caseChoices).length === CASE_STUDIES.length ? "opacity-100" : "opacity-15"}`} />
                </button>

                {/* Evaluation Menu */}
                <button
                  id="nav-evaluasi"
                  onClick={() => { setActiveTab("evaluasi"); setSidebarOpen(false); }}
                  className={`w-full flex items-center justify-between text-left p-2.5 rounded-lg text-xs font-semibold cursor-pointer tracking-tight transition-all
                    ${activeTab === "evaluasi" 
                      ? "bg-teal-500/15 text-teal-400 border-l-2 border-teal-500" 
                      : "text-slate-400 hover:text-slate-200 hover:bg-slate-900"}
                  `}
                >
                  <span className="flex items-center gap-2">
                    <UserCheck className="w-4 h-4 text-amber-400" />
                    Kuis & Evaluasi
                  </span>
                  <CheckCircle className={`w-3.5 h-3.5 text-teal-500 ${quizSubmitted ? "opacity-100" : "opacity-15"}`} />
                </button>

                {/* References Menu */}
                <button
                  id="nav-referensi"
                  onClick={() => { setActiveTab("referensi"); setSidebarOpen(false); }}
                  className={`w-full flex items-center justify-between text-left p-2.5 rounded-lg text-xs font-semibold cursor-pointer tracking-tight transition-all
                    ${activeTab === "referensi" 
                      ? "bg-teal-500/15 text-teal-400 border-l-2 border-teal-500" 
                      : "text-slate-400 hover:text-slate-200 hover:bg-slate-900"}
                  `}
                >
                  <span className="flex items-center gap-2">
                    <BookMarked className="w-4 h-4 text-violet-400" />
                    Daftar Referensi
                  </span>
                </button>

              </div>
            </div>

            {/* Completion Progress widget for sidebar mobile view */}
            <div className="bg-slate-950 p-4 rounded-xl border border-slate-800">
              <p className="text-[10px] text-slate-400 uppercase font-mono font-bold">Progres Pembelajaran</p>
              <div className="flex items-center justify-between mt-1">
                <span className="text-xl font-bold font-display text-white">{calculateProgress()}%</span>
                <span className="text-[9px] text-teal-400 bg-teal-500/10 px-2 py-0.5 rounded border border-teal-500/20">NON-IT S1</span>
              </div>
              <div className="w-full bg-slate-850 h-2 rounded-full overflow-hidden mt-2">
                <div className="bg-gradient-to-r from-teal-500 to-emerald-400 h-full transition-all duration-300" style={{ width: `${calculateProgress()}%` }} />
              </div>
              <p className="text-[9px] text-slate-500 mt-2 leading-tight">Selesaikan silabus, kuis & aktivitas pencocokan untuk meningkatkan indikator progres.</p>
            </div>
          </div>

          <div className="mt-8 border-t border-slate-800/80 pt-4 text-center">
            <p className="text-[10px] text-slate-500 font-mono">Literasi Digital Dasar Universitas © 2026</p>
          </div>
        </aside>

        {/* MAIN COMPREHENSIVE AREA */}
        <main className="flex-1 px-4 py-6 md:p-8 overflow-x-hidden">
          
          {/* TAB 1: INTRO / HALAMAN PEMBUKA */}
          {activeTab === "pembuka" && (
            <div className="space-y-6 max-w-4xl animate-fade-in">
              <div className="relative text-center md:text-left bg-gradient-to-br from-[#121f3d] to-[#0b1224] p-8 rounded-3xl border border-teal-500/15 overflow-hidden">
                <div className="absolute right-0 top-0 w-64 h-64 bg-teal-500/5 blur-3xl rounded-full"></div>
                
                <span className="px-3.5 py-1 bg-teal-500/10 text-teal-300 border border-teal-500/20 text-[10px] font-mono rounded-full font-bold uppercase tracking-wider">
                  Materi Akhir Pilihan Mahasiswa S1 Non-IT
                </span>
                
                <h2 className="text-3xl md:text-5xl font-display font-extrabold mt-4 text-white leading-tight">
                  Mata Kuliah Dasar Keamanan & <span className="text-transparent bg-clip-text bg-gradient-to-r from-teal-400 to-emerald-400">Privasi Digital</span>
                </h2>
                
                <p className="text-sm md:text-base text-slate-300 mt-4 leading-relaxed">
                  Selamat datang di platform pembelajaran interaktif mandiri. Internet memberikan kemudahan akses data, namun sekaligus melahirkan lubang jebakan kerawanan sosial yang mengancam kredensial, keuangan, serta nama baik kita di lingkungan akademik dan pekerjaan. Menguasai literasi data siber bukan lagi keterampilan spesifik tim pengembang komputer, melainkan kecakapan hidup (life skill) vital bagi setiap mahasiswa di abad siber hiper-terkoneksi.
                </p>

                <div className="mt-6 flex flex-wrap gap-3 justify-center md:justify-start">
                  <button 
                    onClick={() => setActiveTab("materi-1")} 
                    className="flex items-center gap-2 bg-gradient-to-r from-teal-600 to-teal-700 hover:from-teal-500 hover:to-teal-600 text-[#071329] font-bold text-xs px-5 py-3 rounded-xl cursor-pointer shadow-lg shadow-teal-500/10 transition-transform active:scale-95"
                  >
                    Mulai Belajar
                    <ChevronRight className="w-4 h-4" />
                  </button>
                  <button 
                    onClick={() => toggleTopicCompletion("pembuka")} 
                    className={`flex items-center gap-2 border text-xs font-semibold px-4 py-3 rounded-xl cursor-pointer transition-all
                      ${completedTopics.includes("pembuka")
                        ? "bg-emerald-500/10 border-emerald-500/40 text-emerald-400"
                        : "border-slate-700 hover:bg-slate-900 text-slate-300"
                      }
                    `}
                  >
                    <CheckCircle className="w-4 h-4" />
                    {completedTopics.includes("pembuka") ? "Selesai Dibaca ✓" : "Tandai Pendahuluan Selesai"}
                  </button>
                </div>
              </div>

              {/* LEARNING OBJECTIVES */}
              <div className="bg-[#10182b] p-6 rounded-2xl border border-slate-800">
                <h3 className="font-display font-bold text-lg text-white mb-4 flex items-center gap-2">
                  <CheckCircle className="text-teal-400 w-5 h-5" />
                  Tujuan Pembelajaran Khusus (Capaian Kuliah):
                </h3>
                <p className="text-xs text-slate-400 mb-4 leading-relaxed">
                  Setelah mempelajari seluruh modul, mahasiswa S1 diwajibkan mampu menyerap 4 kompetensi instusional berikut secara baik:
                </p>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {SUBJECT_OBJECTIVES.map((obj, i) => (
                    <div key={i} className="flex gap-3 p-4 bg-[#0c1222] rounded-xl border border-slate-850">
                      <span className="text-teal-400 font-mono font-bold text-sm bg-teal-500/10 w-6 h-6 shrink-0 rounded-full flex items-center justify-center">
                        {i + 1}
                      </span>
                      <p className="text-xs text-slate-300 leading-relaxed font-medium">
                        {obj}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              {/* QUICK SYLLABUS INDICATOR CARD */}
              <div className="bg-gradient-to-r from-slate-900 to-[#101b33] p-6 rounded-2xl border border-slate-800 flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div className="space-y-1">
                  <h4 className="text-sm font-bold text-white">Panduan Pengoperasian Bahan Ajar</h4>
                  <ul className="text-[11px] text-slate-400 list-disc list-inside space-y-1 py-1">
                    <li>Gunakan tombol navigasi di sebelah kiri untuk berpindah modul.</li>
                    <li>Ada tombol latihan, simulasi kekuatan password, flipcards, dan game pencocokan.</li>
                    <li>Selesaikan kuis evaluasi 5 soal pilihan ganda di akhir pembelajaran.</li>
                  </ul>
                </div>
                <button
                  onClick={generateAndDownloadHTML}
                  className="flex items-center gap-2 py-3 px-4 bg-teal-500 hover:bg-teal-400 text-teal-950 font-bold text-xs rounded-xl cursor-pointer shrink-0 transition-all active:scale-95 shadow-md shadow-teal-500/10"
                >
                  <Download className="w-4 h-4" />
                  Unduh File untuk Belajar Offline (.HTML)
                </button>
              </div>
            </div>
          )}

          {/* DYNAMIC TAB: SUB TOPICS CONTENT (MATERI-1 to MATERI-4) */}
          {SUB_TOPICS.map((topic) => {
            if (activeTab !== topic.id) return null;
            
            return (
              <div key={topic.id} className="space-y-6 max-w-4xl animate-fade-in">
                
                {/* Header Subtopic with completion button */}
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-slate-800 pb-4">
                  <div>
                    <span className="text-[10px] text-teal-400 font-mono font-bold uppercase tracking-wider bg-teal-500/10 px-2.5 py-1 rounded-full border border-teal-500/20">
                      Materi Pembelajaran Utama
                    </span>
                    <h2 className="text-2xl md:text-3.5xl font-display font-black text-white mt-2">
                      {topic.title}
                    </h2>
                    <p className="text-xs text-slate-450 mt-1">
                      {topic.desc}
                    </p>
                  </div>
                  <button
                    onClick={() => toggleTopicCompletion(topic.id)}
                    className={`flex items-center gap-1.5 py-2 px-3.5 rounded-xl font-bold cursor-pointer text-xs shrink-0 transition-all active:scale-95
                      ${completedTopics.includes(topic.id)
                        ? "bg-emerald-500/15 border border-emerald-500/40 text-emerald-400"
                        : "bg-teal-500 text-teal-950 hover:bg-teal-400"
                      }
                    `}
                  >
                    <CheckCircle className="w-4 h-4" />
                    {completedTopics.includes(topic.id) ? "Materi Selesai ✓" : "Tandasi Selesai Dibaca"}
                  </button>
                </div>

                {/* Concept and Point Card Info (Modular list) */}
                <div className="bg-[#11182c] p-6 rounded-2xl border border-slate-800 space-y-6">
                  <div className="border-l-4 border-teal-500 pl-4">
                    <p className="text-sm md:text-base text-slate-200 font-medium leading-relaxed">
                      {topic.concept}
                    </p>
                  </div>

                  {/* Dynamic bullet items with customized sub-cards */}
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4 pt-2">
                    {topic.bullets.map((bullet, idx) => (
                      <div key={idx} className="bg-[#0b101f] p-4 rounded-xl border border-slate-850 flex flex-col justify-between">
                        <div>
                          <span className="text-[9px] font-mono text-slate-500 block uppercase mb-1">Elemen {idx + 1}</span>
                          <h4 className="font-display font-extrabold text-sm text-teal-400">{bullet.t}</h4>
                          <p className="text-[11.5px] text-slate-300 mt-2 leading-relaxed">
                            {bullet.d}
                          </p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* DYNAMIC HANDLES FOR VISUAL TYPES OR PASSWORD INTERACTIVE METER */}
                {topic.visualType === "threat" && (
                  <div className="bg-[#10162a] p-6 rounded-2xl border border-teal-500/10">
                    <h3 className="font-display font-extrabold text-sm text-white mb-4 uppercase tracking-widest text-center">Visualisasi Alur Kerentanan Serangan Siber (Phishing / Apk)</h3>
                    
                    <div className="flex flex-col md:flex-row items-center justify-center gap-4 text-center">
                      <div className="p-4 bg-red-500/10 border border-red-500/25 rounded-xl w-full max-w-[200px]">
                        <AlertTriangle className="w-6 h-6 mx-auto text-red-500 mb-1" />
                        <span className="font-bold text-xs text-white block">1. Bait Serangan</span>
                        <p className="text-[10px] text-slate-400 mt-1">Pelaku mengirim pesan urgensi via chat palsu berupa link/file .APK</p>
                      </div>

                      <div className="text-slate-500 text-lg hidden md:block">→</div>

                      <div className="p-4 bg-yellow-500/10 border border-yellow-500/20 rounded-xl w-full max-w-[200px]">
                        <UserCheck className="w-6 h-6 mx-auto text-yellow-500 mb-1" />
                        <span className="font-bold text-xs text-white block">2. Manipulasi Korban</span>
                        <p className="text-[10px] text-slate-400 mt-1">Korban ditekan cemas, panik, rasa penasaran, lalu mengklik berkas liar</p>
                      </div>

                      <div className="text-slate-500 text-lg hidden md:block">→</div>

                      <div className="p-4 bg-teal-500/10 border border-teal-500/25 rounded-xl w-full max-w-[200px]">
                        <Lock className="w-6 h-6 mx-auto text-teal-400 mb-1" />
                        <span className="font-bold text-xs text-white block">3. Eksploitasi Total</span>
                        <p className="text-[10px] text-slate-400 mt-1">Aplikasi membaca SMS korban, bypass OTP, menguras isi e-wallet bank</p>
                      </div>
                    </div>
                  </div>
                )}

                {topic.visualType === "privacy" && (
                  <div className="bg-[#10162a] p-6 rounded-2xl border border-teal-500/10">
                    <h3 className="font-display font-extrabold text-sm text-white mb-4 uppercase tracking-widest text-center">Matriks Klasifikasi Data Pribadi (Infografis Sederhana)</h3>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div className="bg-slate-900 border border-slate-800 p-4 rounded-xl leading-relaxed">
                        <span className="font-bold text-xs text-red-400 uppercase tracking-widest font-mono">✦ Kategori Data Sangat Sensitif</span>
                        <ul className="text-xs text-slate-350 list-disc list-inside mt-2 space-y-1.5 font-medium">
                          <li>NIK KTP, Tanggal Lahir penuh & ID Kartu Keluarga</li>
                          <li>Swafoto selfie memegang berkas KTP asli</li>
                          <li>Nama gadis ibu kandung (Rujukan data finansial)</li>
                          <li>Kode OTP Transaksi & Kata Sandi Mandiri</li>
                        </ul>
                      </div>
                      <div className="bg-slate-900 border border-slate-800 p-4 rounded-xl leading-relaxed">
                        <span className="font-bold text-xs text-teal-400 uppercase tracking-widest font-mono">✦ Kategori Data Umum Publik</span>
                        <ul className="text-xs text-slate-350 list-disc list-inside mt-2 space-y-1.5 font-medium">
                          <li>Nama lengkap beserta sebutan gelar alumni</li>
                          <li>Status perkuliahan aktf di dalam universitas</li>
                          <li>Alamat surel resmi lembaga (Corporate Email)</li>
                          <li>Bidang konsentrasi kejuruan yang ditekuni</li>
                        </ul>
                      </div>
                    </div>
                  </div>
                )}

                {topic.visualType === "password-meter" && (
                  <div className="bg-gradient-to-r from-teal-950/20 to-slate-900/60 p-6 rounded-2xl border border-teal-500/25 space-y-4">
                    <div className="flex items-center gap-2">
                      <Key className="text-teal-400 w-5.3 h-5.3" />
                      <h4 className="font-display font-extrabold text-sm text-white uppercase">Alat Uji Coba Simulasi Ketangguhan Kata Sandi (Password Tester)</h4>
                    </div>
                    <p className="text-xs text-slate-300">
                      Mari rasakan bagaimana mesin sistem membaca sandi Anda. Silakan masukkan kata sandi buatan di bawah untuk mengukur kekuatan sandi Anda secara instan:
                    </p>
                    <div className="max-w-md space-y-2">
                      <div className="relative">
                        <input
                          type={showPassword ? "text" : "password"}
                          value={passwordToTest}
                          onChange={(e) => setPasswordToTest(e.target.value)}
                          placeholder="Ketik password buatan simulasi Anda..."
                          className="w-full bg-[#070c17]/90 text-white font-mono placeholder:text-slate-600 text-xs md:text-sm p-3.5 pr-10 rounded-xl border border-slate-700 outline-none focus:border-teal-500 transition-colors"
                        />
                        <button
                          type="button"
                          onClick={() => setShowPassword(!showPassword)}
                          className="absolute right-3 top-3.5 text-slate-500 hover:text-slate-300"
                        >
                          {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                        </button>
                      </div>

                      {/* Power Bar */}
                      {passwordToTest && (
                        <div className="pt-2 space-y-2 animate-fade-in">
                          <div className="flex justify-between items-center text-xs">
                            <span className="text-slate-400 font-medium">Tingkat Keandalan:</span>
                            <span className="font-mono font-bold text-white uppercase">{passwordResult.text}</span>
                          </div>
                          
                          {/* Segments of rating */}
                          <div className="w-full bg-slate-800 h-2.5 rounded-full overflow-hidden flex gap-0.5">
                            <div className={`h-full flex-1 transition-colors ${passwordResult.score >= 1 ? passwordResult.color : "bg-slate-700"}`} />
                            <div className={`h-full flex-1 transition-colors ${passwordResult.score >= 2 ? passwordResult.color : "bg-slate-700"}`} />
                            <div className={`h-full flex-1 transition-colors ${passwordResult.score >= 3 ? passwordResult.color : "bg-slate-700"}`} />
                            <div className={`h-full flex-1 transition-colors ${passwordResult.score >= 4 ? passwordResult.color : "bg-slate-700"}`} />
                          </div>

                          {/* Dynamic advice */}
                          {passwordResult.feedback.length > 0 ? (
                            <div className="bg-slate-900/80 p-3 rounded-lg border border-slate-800 text-[10.5px] text-slate-300 space-y-1">
                              <span className="font-bold text-amber-400 block mb-1">Rekomendasi Tambahan Sandi Tangguh:</span>
                              {passwordResult.feedback.map((f, i) => (
                                <p key={i} className="flex gap-1 items-start">
                                  <AlertCircle className="w-3.5 h-3.5 text-orange-400 shrink-0 mt-0.5" />
                                  {f}
                                </p>
                              ))}
                            </div>
                          ) : (
                            <div className="bg-emerald-950/20 p-3 rounded-lg border border-emerald-500/20 text-[11px] text-emerald-400 font-medium flex gap-2 items-center">
                              <CheckCircle className="w-4 h-4 text-emerald-400" />
                              Sandi Anda sangat hebat dan tangguh! Memenuhi semua karakteristik standar internasional.
                            </div>
                          )}
                        </div>
                      )}
                    </div>
                  </div>
                )}

                {topic.visualType === "laws" && (
                  <div className="bg-[#10162a] p-6 rounded-2xl border border-teal-500/10">
                    <h3 className="font-display font-extrabold text-sm text-white mb-4 uppercase tracking-widest text-center">Hak Anda Menurut UU Pelindungan Data Pribadi (Pasal 5 s.d 15)</h3>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs leading-relaxed">
                      <div className="p-3 bg-slate-900 border border-slate-800/80 rounded-xl">
                        <strong className="text-teal-400 block mb-1">1. Hak Memperoleh Informasi</strong>
                        <p className="text-slate-400">Mengetahui kejelasan identitas tuntutan hukum dasar pemrosesan data oleh platform.</p>
                      </div>
                      <div className="p-3 bg-slate-900 border border-slate-800/80 rounded-xl">
                        <strong className="text-teal-400 block mb-1">2. Hak Melakukan Perbaikan</strong>
                        <p className="text-slate-400">Meminta perbaikan atau melengkapi data pribadinya yang tidak akurat.</p>
                      </div>
                      <div className="p-3 bg-slate-900 border border-slate-800/80 rounded-xl">
                        <strong className="text-teal-400 block mb-1">3. Hak Pengakhiran & Pemusnahan</strong>
                        <p className="text-slate-400">Hak menuntut penghentian pemrosesan atau pemutakhiran menyeluruh log riwayat data.</p>
                      </div>
                      <div className="p-3 bg-slate-900 border border-slate-800/80 rounded-xl">
                        <strong className="text-teal-400 block mb-1">4. Hak Menarik Persetujuan</strong>
                        <p className="text-slate-400">Secara sah menarik persetujuan pengelolaan data (consent withdrawal) sewaktu-waktu.</p>
                      </div>
                    </div>
                  </div>
                )}

                {/* Real Case (Kasus Nyata) */}
                <div className="bg-slate-950 p-6 rounded-2xl border border-slate-800/80 space-y-2">
                  <span className="font-mono text-[9px] text-teal-400 font-bold uppercase tracking-wider bg-teal-500/10 px-2 py-0.5 rounded border border-teal-500/20">
                    Studi Kasus Nyata di Indonesia
                  </span>
                  <h3 className="font-display font-black text-white text-base md:text-lg">
                    {topic.kasus.judul}
                  </h3>
                  <p className="text-[12.5px] leading-relaxed text-slate-300">
                    {topic.kasus.detail}
                  </p>
                </div>

                {/* Footer Course Control buttons */}
                <div className="flex justify-between items-center pt-4 border-t border-slate-850/60">
                  <button
                    onClick={() => {
                      const currentIdx = SUB_TOPICS.findIndex(t => t.id === topic.id);
                      if (currentIdx > 0) setActiveTab(SUB_TOPICS[currentIdx - 1].id);
                    }}
                    disabled={SUB_TOPICS.findIndex(t => t.id === topic.id) === 0}
                    className="px-4 py-2 bg-slate-900 text-slate-400 hover:text-white border border-slate-800 rounded-lg text-xs font-semibold cursor-pointer disabled:opacity-20 transition-all active:scale-95"
                  >
                    ← Modul Sebelumnya
                  </button>
                  <button
                    onClick={() => {
                      const currentIdx = SUB_TOPICS.findIndex(t => t.id === topic.id);
                      if (currentIdx < SUB_TOPICS.length - 1) {
                        setActiveTab(SUB_TOPICS[currentIdx + 1].id);
                      } else {
                        setActiveTab("aktivitas");
                      }
                    }}
                    className="px-4 py-2 bg-teal-500/10 text-teal-400 hover:bg-teal-500/20 border border-teal-500/30 rounded-lg text-xs font-semibold cursor-pointer transition-all active:scale-95"
                  >
                    Modul Berikutnya →
                  </button>
                </div>

              </div>
            );
          })}

          {/* TAB: INTERACTIVE ACTIVITIES (FLASHCARDS + CLIK TO MATCH GAME + HANDLES CASES) */}
          {activeTab === "aktivitas" && (
            <div className="space-y-8 max-w-4xl animate-fade-in">
              <div className="border-b border-slate-800 pb-4">
                <span className="text-[10px] text-emerald-400 font-mono font-bold uppercase tracking-wider bg-emerald-500/10 px-2.5 py-1 rounded-full border border-emerald-500/25">
                  Laboratorium Praktik Interaktif
                </span>
                <h2 className="text-2xl md:text-3xl font-display font-black text-white mt-2">
                  Aktivitas Penguatan Materi Mandiri
                </h2>
                <p className="text-xs text-slate-400 mt-1">
                  Uji pemahaman teoretis Anda melalui tiga aktivitas praktis interaktif di bawah ini.
                </p>
              </div>

              {/* ACTIVITY 1: FLASHCARDS INTERACTIVE */}
              <div className="bg-[#10182b] p-6 rounded-2xl border border-slate-800">
                <div className="flex items-center gap-2 mb-2">
                  <Layers className="text-teal-400 w-5 h-5" />
                  <h3 className="font-display font-extrabold text-base text-white">Aktivitas 1: Flashcard Istilah Keamanan Digital (Flip Card 3D)</h3>
                </div>
                <p className="text-xs text-slate-400 mb-6">
                  Klik masing-masing kartu di bawah untuk memicu efek putaran 3D guna melihat deskripsi makna istilah siber krusial.
                </p>

                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
                  {FLASHCARDS.map((card) => {
                    const isFlipped = flippedCards.includes(card.id);
                    return (
                      <div 
                        key={card.id}
                        id={`flashcard-${card.id}`}
                        onClick={() => handleCardClick(card.id)}
                        className="perspective-1000 w-full h-44 cursor-pointer focus:outline-none"
                      >
                        <div className={`relative w-full h-full transform-style-3d duration-500 transition-transform ${isFlipped ? "rotate-y-180" : ""}`}>
                          
                          {/* Card Front */}
                          <div className="absolute inset-0 backface-hidden bg-[#0c1224] rounded-xl border border-teal-500/20 p-5 flex flex-col justify-between items-center text-center shadow-lg hover:border-teal-400/40 transition-colors">
                            <span className="p-2 bg-teal-500/5 text-teal-400 rounded-full border border-teal-500/10">
                              <Shield className="w-5 h-5" />
                            </span>
                            <span className="font-display font-black text-base text-teal-300 tracking-tight">{card.term}</span>
                            <span className="text-[9px] font-mono text-slate-500 tracking-wider">TEKAN UNTUK PREVIEW</span>
                          </div>

                          {/* Card Back */}
                          <div className="absolute inset-0 backface-hidden rotate-y-180 bg-[#073834] rounded-xl border border-teal-400/40 p-5 flex flex-col justify-center items-center text-center shadow-2xl">
                            <h4 className="font-display font-bold text-xs text-teal-300 tracking-wider uppercase mb-2">Definisi {card.term}:</h4>
                            <p className="text-xs text-teal-100 leading-relaxed font-medium">
                              {card.def}
                            </p>
                          </div>

                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* ACTIVITY 2: CLICK TO MATCH GAME (STABLE ACROSS MOBILE IFRAMES) */}
              <div id="game-drag-drop" className="bg-[#10182b] p-6 rounded-2xl border border-slate-800">
                <div className="flex items-center justify-between mb-2">
                  <div className="flex items-center gap-2">
                    <UserCheck className="text-teal-400 w-5 h-5" />
                    <h3 className="font-display font-extrabold text-base text-white">Aktivitas 2: Pasangan Solusi Penanggulangan Ancaman</h3>
                  </div>
                  <button 
                    onClick={resetPairingGame}
                    className="flex items-center gap-1.5 px-3 py-1.5 bg-slate-900 hover:bg-slate-850 hover:text-white text-slate-400 border border-slate-800 text-[10px] uppercase font-mono font-bold rounded-lg cursor-pointer"
                  >
                    <RefreshCw className="w-3 h-3" /> Reset Game
                  </button>
                </div>
                <p className="text-xs text-slate-400 mb-6">
                  <span className="font-bold text-teal-400">Aturan Bermain:</span> Carilah mitigator perlindungan yang tepat. Klik salah satu ancaman di kolom kiri hingga menyala, lalu pilih mitigasinya di kolom sebelah kanan.
                </p>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 relative">
                  
                  {/* Column A (Threats list) */}
                  <div className="space-y-3">
                    <span className="text-[10px] font-mono text-slate-500 font-bold uppercase tracking-wider block border-b border-slate-850 pb-1">Kategori Bahaya Ancaman</span>
                    {MATCH_THREATS.map((t) => {
                      const isMatched = !!pairsMatched[t.id];
                      const isSelected = selectedThreat === t.id;
                      return (
                        <button
                          key={t.id}
                          id={t.id}
                          onClick={() => selectThreatItem(t.id)}
                          disabled={isMatched}
                          className={`w-full p-4 rounded-xl text-left border text-xs leading-relaxed font-semibold transition-all flex items-start gap-3 relative
                            ${isMatched 
                              ? "bg-emerald-950/20 border-emerald-500/20 text-slate-500" 
                              : isSelected
                              ? "bg-teal-500/10 border-teal-400 text-teal-300 ring-1 ring-teal-400"
                              : "bg-[#0b101f] border-slate-805 text-slate-200 hover:border-slate-700 cursor-pointer"
                            }
                          `}
                        >
                          <span className="w-5 h-5 rounded-full bg-slate-800 border border-slate-700 font-mono text-[10px] shrink-0 flex items-center justify-center font-bold">
                            {t.id === "t1" ? "A" : t.id === "t2" ? "B" : t.id === "t3" ? "C" : "D"}
                          </span>
                          <span>{t.text}</span>
                          {isMatched && <CheckCircle className="w-4 h-4 text-emerald-400 shrink-0 ml-auto" />}
                        </button>
                      );
                    })}
                  </div>

                  {/* Column B (Mitigations list) */}
                  <div className="space-y-3">
                    <span className="text-[10px] font-mono text-slate-500 font-bold uppercase tracking-wider block border-b border-slate-850 pb-1">Taktik Proteksi Penanggulangan</span>
                    {MATCH_MITIGATIONS.map((m) => {
                      // Check if this mitigation has been paired up with any threat
                      const pairedThreat = Object.keys(pairsMatched).find(key => pairsMatched[key] === m.id);
                      const isMatched = !!pairedThreat;
                      return (
                        <button
                          key={m.id}
                          id={m.id}
                          onClick={() => selectMitigationItem(m.id)}
                          disabled={isMatched}
                          className={`w-full p-4 rounded-xl text-left border text-xs leading-relaxed font-semibold transition-all flex items-start gap-3
                            ${isMatched 
                              ? "bg-emerald-950/20 border-emerald-500/20 text-emerald-500/50" 
                              : "bg-[#0b101f] border-slate-805 text-slate-200 hover:border-slate-700 cursor-pointer"
                            }
                          `}
                        >
                          <span className="w-5 h-5 rounded-full bg-slate-800 border border-slate-700 font-mono text-[10px] shrink-0 flex items-center justify-center font-bold">
                            {m.id === "m1" ? "1" : m.id === "m2" ? "2" : m.id === "m3" ? "3" : "4"}
                          </span>
                          <span>{m.text}</span>
                          {isMatched && <CheckCircle className="w-4 h-4 text-emerald-400 shrink-0 ml-auto" />}
                        </button>
                      );
                    })}
                  </div>

                </div>

                {/* Feedbacks of matching */}
                <div className="mt-4 p-4 rounded-xl bg-[#090e1a] border border-slate-800 flex items-center gap-2">
                  <HelpCircle className="w-4 h-4 text-teal-400 shrink-0" />
                  <p className="text-xs text-slate-350 leading-relaxed font-mono">
                    {pairingFeedback || "Pilih satu ancaman di sebelah kiri untuk memulai penjodohan keamanan."}
                  </p>
                </div>

                {Object.keys(pairsMatched).length === MATCH_THREATS.length && (
                  <div className="mt-4 p-4 bg-emerald-500/10 border border-emerald-500/25 rounded-xl text-xs text-emerald-400 font-bold flex items-center gap-2 animate-fade-in shadow-inner">
                    <Award className="w-5 h-5 text-emerald-400" />
                    <span>Hebat sekali! Anda berhasil mencocokkan seluruh model ancaman siber dengan tindakan penanggulangan yang paling efisien.</span>
                  </div>
                )}
              </div>

              {/* ACTIVITY 3: INTUITION CASE STUDIES */}
              <div className="bg-[#10182b] p-6 rounded-2xl border border-slate-800 space-y-6">
                <div className="flex items-center gap-2">
                  <BookOpen className="text-teal-400 w-5 h-5" />
                  <h3 className="font-display font-extrabold text-base text-white">Aktivitas 3: Analisis Skenario Studi Kasus Lapangan</h3>
                </div>
                <p className="text-xs text-slate-400">
                  Baca skenario riil di bawah dan tentukan langkah perlindungan terbaik yang wajib Anda pilih sebagai insan akademis yang berdaya siber.
                </p>

                <div className="space-y-6">
                  {CASE_STUDIES.map((cs) => {
                    const activeChoiceIdx = caseChoices[cs.id];
                    return (
                      <div key={cs.id} className="bg-slate-950 p-5 rounded-2xl border border-slate-850 space-y-4">
                        <h4 className="font-display font-bold text-sm text-teal-400 flex items-center gap-2">
                          <AlertTriangle className="w-4 h-4 text-orange-400" />
                          {cs.title}
                        </h4>
                        <p className="text-xs md:text-[12.5px] leading-relaxed text-slate-300 bg-[#0a0f1d] p-3 rounded-lg border border-slate-900 italic font-medium">
                          {cs.scenario}
                        </p>
                        
                        <div className="space-y-2">
                          <p className="text-[10px] text-slate-500 uppercase tracking-widest font-mono font-bold">Pilihan Tindakan Anda:</p>
                          {cs.options.map((opt, oIdx) => {
                            const isSelected = activeChoiceIdx === oIdx;
                            return (
                              <button
                                key={oIdx}
                                onClick={() => setCaseChoices(prev => ({ ...prev, [cs.id]: oIdx }))}
                                className={`w-full p-3 rounded-xl border text-left text-xs leading-relaxed font-semibold transition-all flex items-start gap-2.5 relative
                                  ${isSelected 
                                    ? opt.isBest 
                                      ? "bg-emerald-950/25 border-emerald-500 text-emerald-300 font-bold"
                                      : "bg-red-950/25 border-red-500 text-red-300 font-bold"
                                    : "bg-[#0c1224] border-slate-850 text-slate-350 hover:border-slate-800 hover:text-white cursor-pointer"
                                  }
                                `}
                              >
                                <span className={`w-4.5 h-4.5 rounded-full border text-[10px] font-bold font-mono flex items-center justify-center shrink-0 mt-0.5
                                  ${isSelected 
                                    ? opt.isBest 
                                      ? "border-emerald-500 text-emerald-400 bg-emerald-500/10"
                                      : "border-red-500 text-red-400 bg-red-500/10"
                                    : "border-slate-700 text-slate-500"
                                  }
                                `}>
                                  {oIdx === 0 ? "A" : oIdx === 1 ? "B" : "C"}
                                </span>
                                <span>{opt.text}</span>
                              </button>
                            );
                          })}
                        </div>

                        {/* Case Study Feedback render */}
                        {activeChoiceIdx !== undefined && (
                          <div className={`p-4 rounded-xl text-xs leading-relaxed font-medium animate-fade-in flex gap-2.5
                            ${cs.options[activeChoiceIdx].isBest
                              ? "bg-emerald-500/10 border border-emerald-500/25 text-emerald-300"
                              : "bg-red-500/10 border border-red-500/20 text-red-300"
                            }
                          `}>
                            {cs.options[activeChoiceIdx].isBest ? (
                              <CheckCircle className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                            ) : (
                              <AlertCircle className="w-4 h-4 text-red-400 shrink-0 mt-0.5" />
                            )}
                            <div>
                              <strong className="block mb-1">{cs.options[activeChoiceIdx].isBest ? "Langkah Sangat Sangat Tepat!" : "Langkah Berisiko Tinggi!"}</strong>
                              {cs.options[activeChoiceIdx].feedback}
                            </div>
                          </div>
                        )}
                      </div>
                    );
                  })}
                </div>
              </div>

            </div>
          )}

          {/* TAB: EVALUATION / QUIZ */}
          {activeTab === "evaluasi" && (
            <div className="space-y-6 max-w-4xl animate-fade-in">
              <div className="border-b border-slate-800 pb-4">
                <span className="text-[10px] text-amber-400 font-mono font-bold uppercase tracking-wider bg-amber-500/10 px-2.5 py-1 rounded-full border border-amber-500/25">
                  Ujian Capaian Kompetensi Mandiri
                </span>
                <h2 className="text-2xl md:text-3.5xl font-display font-black text-white mt-2">
                  Kuis Evaluasi Keamanan Siber
                </h2>
                <p className="text-xs text-slate-450 mt-1">
                  Uji kematangan literasi digital Anda dengan menjawab kuis otentik di bawah ini secara mandiri.
                </p>
              </div>

              {!quizSubmitted ? (
                <div className="bg-[#10182b] p-6 rounded-2xl border border-slate-800 space-y-6">
                  <div className="p-4 bg-amber-500/10 text-amber-400 text-xs rounded-xl border border-amber-500/20 flex gap-2.5 items-center">
                    <HelpCircle className="w-5 h-5 text-amber-400 shrink-0" />
                    <span>Lengkapi kelima soal pilihan ganda di bawah ini. Jawaban tidak dikirim ke server melainkan dikalkulasi secara lokal demi proteksi privasi murni Anda.</span>
                  </div>

                  <div className="space-y-6">
                    {QUIZ_QUESTIONS.map((q, idx) => (
                      <div key={q.id} className="bg-[#0b101f] p-5 rounded-xl border border-slate-850 space-y-3">
                        <h4 className="font-display font-extrabold text-sm text-white flex gap-2">
                          <span className="text-teal-400 font-mono">Soal {idx + 1}.</span>
                          <span>{q.q}</span>
                        </h4>
                        
                        <div className="grid grid-cols-1 gap-2">
                          {q.options.map((opt, oIdx) => {
                            const isChosen = quizAnswers[q.id] === oIdx;
                            return (
                              <button
                                key={oIdx}
                                onClick={() => setQuizAnswers(prev => ({ ...prev, [q.id]: oIdx }))}
                                className={`w-full p-3 rounded-lg text-left text-xs leading-relaxed font-semibold transition-all flex items-start gap-2.5 relative cursor-pointer
                                  ${isChosen 
                                    ? "bg-teal-500/10 border-teal-500 text-teal-300 font-bold"
                                    : "bg-slate-950/60 border-slate-900 text-slate-350 hover:border-slate-800"
                                  }
                                `}
                              >
                                <span className={`w-4 h-4 rounded-full border text-[9px] font-bold font-mono flex items-center justify-center shrink-0 mt-0.5
                                  ${isChosen ? "border-teal-400 text-teal-400 bg-teal-400/10" : "border-slate-700 text-slate-500"}
                                `}>
                                  {oIdx === 0 ? "A" : oIdx === 1 ? "B" : oIdx === 2 ? "C" : "D"}
                                </span>
                                <span>{opt}</span>
                              </button>
                            );
                          })}
                        </div>
                      </div>
                    ))}
                  </div>

                  <div className="pt-4 border-t border-slate-850 flex justify-end">
                    <button
                      id="btn-grading-submit"
                      onClick={handleSubmitQuiz}
                      disabled={Object.keys(quizAnswers).length < QUIZ_QUESTIONS.length}
                      className="px-6 py-3.5 bg-gradient-to-r from-teal-500 to-emerald-400 hover:from-teal-400 hover:to-emerald-300 text-slate-950 font-display font-extrabold text-xs tracking-wider uppercase rounded-xl cursor-pointer shadow-lg disabled:opacity-20 active:scale-95 transition-all text-center"
                    >
                      Kirim & Evaluasi Jawaban Saya
                    </button>
                  </div>
                </div>
              ) : (
                <div className="space-y-6 animate-fade-in">
                  
                  {/* Performance feedback banner */}
                  <div className="bg-gradient-to-br from-[#12263a] to-[#0b1021] p-8 rounded-3xl border border-teal-500/30 text-center relative overflow-hidden">
                    <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-80 h-80 bg-teal-500/5 blur-3xl rounded-full"></div>
                    <Award className="w-16 h-16 text-teal-400 mx-auto animate-bounce mb-3" />
                    
                    <span className="px-3 py-1 bg-teal-500/10 text-teal-300 text-[10px] font-mono tracking-widest font-bold uppercase rounded-full border border-teal-500/20">
                      Sertifikat Kelulusan Mandiri
                    </span>
                    
                    <h3 className="text-2xl font-display font-black text-white mt-3">Kuis Kinerja Evaluasi Selesai!</h3>
                    
                    <div className="my-6">
                      <span className="text-5xl md:text-7xl font-display font-black text-transparent bg-clip-text bg-gradient-to-r from-teal-400 to-emerald-300">
                        {quizScore} <span className="text-xl md:text-2xl text-slate-400 font-medium font-sans">/ 100</span>
                      </span>
                    </div>

                    <p className="text-xs md:text-sm text-slate-350 max-w-xl mx-auto leading-relaxed">
                      {quizScore >= 80 
                        ? `Selamat atas pencapaian Anda! Anda terbukti menguasai literasi data siber dasar dengan nilai sangat memuaskan.` 
                        : `Pencapaian belajar Anda cukup baik. Silakan luangkan waktu ekstra membaca modul pengkajian ulang di atas agar lebih mahir.`}
                    </p>

                    <div className="mt-6 flex justify-center gap-3">
                      <button 
                        onClick={resetQuiz} 
                        className="px-4 py-2 bg-slate-900 hover:bg-slate-850 hover:text-white text-slate-400 border border-slate-800 text-xs font-semibold rounded-lg cursor-pointer transition-colors"
                      >
                        Ulangi Kuis
                      </button>
                      <button 
                        onClick={generateAndDownloadHTML}
                        className="px-4 py-2 bg-teal-500 hover:bg-teal-400 text-slate-950 font-bold text-xs rounded-lg cursor-pointer transition-all shadow-md shadow-teal-500/10"
                      >
                        Ekspor Bahan Ajar (.HTML)
                      </button>
                    </div>
                  </div>

                  {/* DISCUSSION PIECE BY PIECE (Pembahasan Kunci Jawaban) */}
                  <div className="bg-[#10182b] p-6 rounded-2xl border border-slate-800 space-y-6">
                    <h3 className="font-display font-extrabold text-base text-white">Pembahasan Kunci Jawaban Soal:</h3>
                    
                    <div className="space-y-4">
                      {QUIZ_QUESTIONS.map((q, idx) => {
                        const chosenIdx = quizAnswers[q.id];
                        const isCorrect = chosenIdx === q.correctIdx;
                        return (
                          <div key={q.id} className="p-4 bg-slate-950 rounded-xl border border-slate-850 space-y-2 text-xs leading-relaxed">
                            <div className="flex items-start justify-between gap-4">
                              <h4 className="font-bold text-slate-200">
                                {idx + 1}. {q.q}
                              </h4>
                              <span className={`px-2 py-0.5 rounded text-[9px] font-bold shrink-0 uppercase font-mono
                                ${isCorrect 
                                  ? "bg-emerald-500/10 text-emerald-400 border border-emerald-500/20" 
                                  : "bg-red-500/10 text-red-400 border border-red-500/20"
                                }
                              `}>
                                {isCorrect ? "BENAR" : "SALAH"}
                              </span>
                            </div>
                            <p className="text-slate-400 font-medium">
                              Jawaban Anda: <span className={isCorrect ? "text-emerald-400" : "text-red-400"}>{q.options[chosenIdx]}</span>
                            </p>
                            {!isCorrect && (
                              <p className="text-[#14b8a6]">
                                Kunci Jawaban Resmi: {q.options[q.correctIdx]}
                              </p>
                            )}
                            <div className="p-3 bg-[#0a0f1c] rounded-lg border border-slate-900 text-slate-450 mt-1">
                              <span className="font-bold text-teal-400 block mb-0.5">Analisis Pembahasan:</span>
                              {q.explanation}
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  </div>

                </div>
              )}

            </div>
          )}

          {/* TAB: REFERENCES (Daftar Referensi Resmi) */}
          {activeTab === "referensi" && (
            <div className="space-y-6 max-w-4xl animate-fade-in">
              <div className="border-b border-slate-800 pb-4">
                <span className="text-[10px] text-violet-400 font-mono font-bold uppercase tracking-wider bg-violet-500/10 px-2.5 py-1 rounded-full border border-violet-500/25">
                  Kepustakaan & Validasi
                </span>
                <h2 className="text-2xl md:text-3.5xl font-display font-black text-white mt-2">
                  Daftar Referensi Akademis
                </h2>
                <p className="text-xs text-slate-450 mt-1">
                  Kumpulan sitasi rujukan resmi nasional dan global yang dapat digunakan mahasiswa untuk landasan penyusunan makalah / tugas akhir literasi digital.
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {REFERENSI_LIST.map((ref, idx) => (
                  <div key={idx} className="bg-[#10182b] p-5 rounded-2xl border border-slate-800 flex flex-col justify-between hover:border-teal-500/25 transition-all">
                    <div>
                      <span className="text-[9px] font-mono text-slate-500 font-bold uppercase block mb-1">RUJUKAN {idx + 1}</span>
                      <h3 className="font-display font-extrabold text-sm text-teal-400">{ref.nama}</h3>
                      <p className="text-[10.5px] text-slate-500 mt-0.5 font-medium">{ref.lembaga}</p>
                      <p className="text-[12px] leading-relaxed text-slate-350 mt-3 font-medium">
                        {ref.kegunaan}
                      </p>
                    </div>
                    <div className="pt-4 mt-4 border-t border-slate-850 flex justify-end">
                      <a 
                        href={ref.link} 
                        target="_blank" 
                        rel="noopener noreferrer"
                        className="flex items-center gap-1.5 text-[10.5px] font-mono text-slate-400 hover:text-teal-400 transition-colors"
                      >
                        Buka Tautan Resmi <ExternalLink className="w-3.5 h-3.5" />
                      </a>
                    </div>
                  </div>
                ))}
              </div>

              {/* DOWNLOAD BULK MATERIALS */}
              <div className="bg-[#0e2133] p-6 rounded-2xl border border-teal-500/20 text-center space-y-3">
                <span className="px-3 py-1 bg-teal-500/10 text-teal-400 text-[10px] font-mono uppercase tracking-wider rounded-full border border-teal-500/20">Bahan Ajar Portabel Lengkap</span>
                <h3 className="text-lg font-display font-bold text-white">Butuh Mengumpulkan Tugas Ini Sebagai Tugas Mandiri?</h3>
                <p className="text-xs text-slate-300 max-w-xl mx-auto leading-relaxed">
                  Gunakan tombol pengekspor di bawah untuk mendapatkan file berkas media ajar satu file utuh mandiri (HTML, CSS, JS menyatu) yang bisa langsung dijalankan secara offline tanpa instalasi di komputer Bapak / Ibu dosen penguji Anda!
                </p>
                <button
                  id="btn-export-bottom"
                  onClick={generateAndDownloadHTML}
                  className="mx-auto flex items-center justify-center gap-2 py-3 px-6 bg-teal-500 hover:bg-teal-400 text-teal-950 font-display font-extrabold text-xs tracking-wide uppercase rounded-xl cursor-pointer transition-all active:scale-95 shadow-md shadow-teal-500/20"
                >
                  <Download className="w-4 h-4" /> Export Media Belajar Mandiri (.HTML)
                </button>
              </div>

            </div>
          )}

        </main>

      </div>

    </div>
  );
}
