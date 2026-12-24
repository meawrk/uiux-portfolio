export type ProjectCategory = "All" | "Mobile App" | "Website" | "Design System";

export interface ProjectItem {
  id: string;
  title: string;
  category: Exclude<ProjectCategory, "All">;
  client: string;
  year: string;
  summary: string;
  role: string;
  tools: string[];
  thumbnail: string;
  gallery: string[];
}

export const PROFILE = {
  name: "Mukhamad Eko Arifudin",
  shortName: "Eko Arifudin",
  role: "UI/UX Designer",
  tagline: "Merancang Pengalaman Digital yang Sederhana, Jelas & Bermakna",
  bio: "UI/UX Designer dengan fondasi kuat di Desain Komunikasi Visual. Fokus pada pendekatan sistematis dan konsisten untuk menerjemahkan kebutuhan bisnis menjadi antarmuka digital yang intuitif, fungsional, dan mudah digunakan.",
  email: "mukhamadekoarifudin22@gmail.com",
  phone: "082324347657",
  whatsapp: "https://wa.me/6282324347657",
  education: "Diploma III Desain Komunikasi Visual — Politeknik Harapan Bersama Tegal",
};

export const UIUX_SKILLS = [
  {
    title: "UI/UX Design & Prototyping",
    description:
      "Merancang user flow, wireframe, high-fidelity UI, hingga interactive prototype yang siap diuji dan dikembangkan.",
    tools: ["Figma", "Adobe XD", "Framer"],
  },
  {
    title: "Design System Architecture",
    description:
      "Membangun komponen terstandarisasi, token warna, tipografi, dan dokumentasi desain agar produk konsisten dan skalabel.",
    tools: ["Component Library", "Design Tokens", "Guidelines"],
  },
  {
    title: "User-Centered Problem Solving",
    description:
      "Menerjemahkan kebutuhan bisnis dan kompleksitas data (pemerintahan, properti, logistik) menjadi alur yang mudah dipahami.",
    tools: ["User Flow", "Information Architecture", "Usability"],
  },
  {
    title: "Visual & Brand Consistency",
    description:
      "Didukung latar belakang Desain Komunikasi Visual untuk memastikan hirarki visual, tipografi, dan estetika tetap tajam.",
    tools: ["Visual Hierarchy", "Responsive Web", "Mobile UI"],
  },
];

export const UIUX_EXPERIENCE = [
  {
    role: "UI/UX Designer",
    company: 'Proyek Pribadi "Bungkusin"',
    period: "Des 2026",
    description:
      "Merancang pengalaman pengguna (UX) dan antarmuka (UI) secara menyeluruh untuk platform digital Bungkusin, mulai dari landing page hingga alur berlangganan.",
  },
  {
    role: "UI/UX Designer (Purnawaktu)",
    company: "PT. Mitreka Solusi Indonesia",
    period: "Sep 2024 – Des 2026",
    description:
      "Merancang desain UI/UX untuk kebutuhan internal perusahaan maupun klien eksternal, termasuk pengembangan produk digital dan design system.",
  },
  {
    role: "UI/UX Designer (Paruhwaktu)",
    company: "PT. Grahaniaga Tatautama",
    period: "Apr 2023 – Sep 2024",
    description:
      "Merancang antarmuka digital yang fungsional untuk mendukung sistem internal, layanan klien, dan platform digital di bidang properti & konstruksi.",
  },
  {
    role: "UI/UX Designer (Purnawaktu)",
    company: "PT. Universal Express",
    period: "Feb 2024 – Apr 2024",
    description:
      "Merancang tampilan dan pengalaman pengguna produk digital logistik & ekspedisi yang intuitif dan efisien bagi pengguna internal maupun pelanggan akhir.",
  },
  {
    role: "UI/UX Designer (Purnawaktu)",
    company: "PT. Mega Nirwana Propertindo",
    period: "Des 2023 – Feb 2024",
    description:
      "Mengelola kebutuhan desain UI/UX aplikasi web dan mobile perusahaan untuk mendukung pemasaran dan citra profesional di bidang properti.",
  },
  {
    role: "UI/UX Designer (Purnawaktu)",
    company: "PT. Ziosva Multi Teknologi",
    period: "Sep 2023 – Des 2023",
    description:
      "Mendesain aplikasi web dan mobile mulai dari perencanaan pengalaman pengguna (UX), visual antarmuka (UI), hingga elemen desain produk teknologi.",
  },
];

export const PROJECTS: ProjectItem[] = [
  {
    id: "bungkusin",
    title: "Bungkusin Portal Langganan Aplikasi",
    category: "Website",
    client: "Proyek Pribadi",
    year: "Des 2026",
    summary:
      "Perancangan UI/UX portal langganan premium untuk aplikasi produktivitas, AI, dan hiburan dalam satu platform dengan fokus pada kejelasan paket harga dan alur berlangganan.",
    role: "UI/UX Designer",
    tools: ["Figma", "Web UI", "Design System"],
    thumbnail: "/projects/bungkusin/landing page.webp",
    gallery: [
      "/projects/bungkusin/landing page.webp",
      "/projects/bungkusin/login.webp",
      "/projects/bungkusin/register.webp",
      "/projects/bungkusin/cms customer.webp",
      "/projects/bungkusin/chatbot.webp",
    ],
  },
  {
    id: "taskflow-mobile",
    title: "Taskflow Mobile",
    category: "Mobile App",
    client: "PT. Mitreka Solusi Indonesia (Internal)",
    year: "Sep 2026",
    summary:
      "Perancangan UI/UX aplikasi mobile manajemen tugas internal Mitreka, mencakup alur onboarding, autentikasi, pembuatan & edit task, filtering, sorting, hingga profil pengguna.",
    role: "UI/UX Designer",
    tools: ["Figma", "Mobile UI", "Prototyping"],
    thumbnail: "/projects/taskflow-mobile/home.webp",
    gallery: [
      "/projects/taskflow-mobile/splash screen.webp",
      "/projects/taskflow-mobile/login.webp",
      "/projects/taskflow-mobile/register.webp",
      "/projects/taskflow-mobile/home.webp",
      "/projects/taskflow-mobile/add task.webp",
      "/projects/taskflow-mobile/edit task.webp",
      "/projects/taskflow-mobile/filtering.webp",
      "/projects/taskflow-mobile/sorting.webp",
      "/projects/taskflow-mobile/profile.webp",
    ],
  },
  {
    id: "asabri-mobile",
    title: "ASABRI Mobile App",
    category: "Mobile App",
    client: "PT ASABRI (Persero)",
    year: "Jan 2026",
    summary:
      "Redesain pengalaman mobile app untuk layanan peserta ASABRI, mencakup alur onboarding, autentikasi OTP, manajemen akun, hingga dashboard utama yang lebih modern dan ramah pengguna.",
    role: "UI/UX Designer",
    tools: ["Figma", "Mobile UI", "Prototyping"],
    thumbnail: "/projects/asabri-mobile/home.webp",
    gallery: [
      "/projects/asabri-mobile/splash screen 1.webp",
      "/projects/asabri-mobile/splash screen 2.webp",
      "/projects/asabri-mobile/splash screen 3.webp",
      "/projects/asabri-mobile/login.webp",
      "/projects/asabri-mobile/register.webp",
      "/projects/asabri-mobile/otp.webp",
      "/projects/asabri-mobile/forgot pin.webp",
      "/projects/asabri-mobile/home.webp",
      "/projects/asabri-mobile/message.webp",
      "/projects/asabri-mobile/account.webp",
    ],
  },
  {
    id: "simpel-komdigi",
    title: "SIMPEL Komdigi (Mobile & Web)",
    category: "Mobile App",
    client: "Kementerian Komunikasi dan Digital",
    year: "Agu 2025",
    summary:
      "Perancangan antarmuka multi-platform (Mobile & Website) untuk sistem layanan publik Komdigi dengan fokus pada kemudahan navigasi dan kejelasan informasi.",
    role: "UI/UX Designer",
    tools: ["Figma", "Responsive UI", "Mobile & Web"],
    thumbnail: "/projects/simpel-komdigi/simpel komdigi website.webp",
    gallery: [
      "/projects/simpel-komdigi/simpel komdigi website.webp",
      "/projects/simpel-komdigi/simpel komdigi mobile.webp",
    ],
  },
  {
    id: "mitreka-design-system",
    title: "Mitreka Design System",
    category: "Design System",
    client: "PT. Mitreka Solusi Indonesia",
    year: "Nov 2026",
    summary:
      "Penyusunan design system terpusat meliputi dokumentasi komponen, landing page showcase, dan panduan penerapan agar tim developer & designer bekerja lebih cepat dan konsisten.",
    role: "UI/UX Designer",
    tools: ["Figma", "Design Tokens", "Documentation"],
    thumbnail: "/projects/mitreka-design-system/landing page.webp",
    gallery: [
      "/projects/mitreka-design-system/landing page.webp",
      "/projects/mitreka-design-system/document.webp",
      "/projects/mitreka-design-system/penerapan.webp",
    ],
  },
  {
    id: "cits-design-system",
    title: "CITS Design System",
    category: "Design System",
    client: "Enterprise Internal System",
    year: "Nov 2026",
    summary:
      "Pengembangan standar visual dan library komponen UI untuk ekosistem aplikasi CITS, lengkap dengan dokumentasi penggunaan dan contoh implementasi.",
    role: "UI/UX Designer",
    tools: ["Figma", "Component Library", "Guidelines"],
    thumbnail: "/projects/cits-design-system/landing page.webp",
    gallery: [
      "/projects/cits-design-system/landing page.webp",
      "/projects/cits-design-system/document.webp",
      "/projects/cits-design-system/penerapan.webp",
    ],
  },
  {
    id: "psd-bkpm",
    title: "Portal Satu Data BKPM",
    category: "Website",
    client: "Kementerian Investasi / BKPM",
    year: "Apr 2024",
    summary:
      "Desain landing page portal data investasi nasional yang menekankan keterbacaan data, pencarian cepat, dan tampilan profesional untuk pemangku kepentingan.",
    role: "UI/UX Designer",
    tools: ["Figma", "Web UI", "Information Architecture"],
    thumbnail: "/projects/psd-bkpm/psd bkpm landing page.webp",
    gallery: ["/projects/psd-bkpm/psd bkpm landing page.webp"],
  },
  {
    id: "pir-bkpm",
    title: "Potensi Investasi Regional BKPM",
    category: "Website",
    client: "Kementerian Investasi / BKPM",
    year: "Okt 2026",
    summary:
      "Perancangan antarmuka website informasi potensi investasi daerah dan profil kawasan untuk memudahkan investor mengeksplorasi peluang di berbagai wilayah Indonesia.",
    role: "UI/UX Designer",
    tools: ["Figma", "Web UI", "Data Presentation"],
    thumbnail: "/projects/pir-bkpm/landing page.webp",
    gallery: [
      "/projects/pir-bkpm/landing page.webp",
      "/projects/pir-bkpm/profil kawasan.webp",
    ],
  },
  {
    id: "inline-esdm",
    title: "Inline ESDM Website",
    category: "Website",
    client: "Kementerian ESDM",
    year: "Agu 2025",
    summary:
      "Desain website layanan informasi sektor energi dan sumber daya mineral dengan struktur konten yang rapi dan mudah diakses.",
    role: "UI/UX Designer",
    tools: ["Figma", "Web UI", "Layouting"],
    thumbnail: "/projects/inline-esdm/inline website.webp",
    gallery: ["/projects/inline-esdm/inline website.webp"],
  },
  {
    id: "graha-niaga",
    title: "Graha Niaga Website",
    category: "Website",
    client: "PT. Grahaniaga Tatautama",
    year: "Mar 2024",
    summary:
      "Perancangan website company profile dan layanan properti/konstruksi yang modern, bersih, dan membangun kepercayaan klien.",
    role: "UI/UX Designer",
    tools: ["Figma", "Web UI", "Corporate Branding"],
    thumbnail: "/projects/graha-niaga/graha niaga.webp",
    gallery: ["/projects/graha-niaga/graha niaga.webp"],
  },
  {
    id: "freigo-website",
    title: "Freigo Website & CMS",
    category: "Website",
    client: "Freigo",
    year: "Jan 2024",
    summary:
      "Perancangan antarmuka website dan sistem CMS untuk pengelolaan operasional logistik dan pengiriman secara efisien.",
    role: "UI/UX Designer",
    tools: ["Figma", "Web UI", "CMS Dashboard"],
    thumbnail: "/projects/freigo-website/cms.webp",
    gallery: [
      "/projects/freigo-website/cms.webp",
      "/projects/freigo-website/login.webp",
    ],
  },
];

export const FAQS = [
  {
    q: "Layanan UI/UX apa saja yang bisa saya bantu?",
    a: "Saya menangani perancangan UI/UX untuk aplikasi Mobile (iOS/Android), Website & Landing Page, Dashboard/Sistem Internal, hingga penyusunan Design System dari nol.",
  },
  {
    q: "Tools apa yang biasa digunakan dalam proses desain?",
    a: "Utamanya menggunakan Figma untuk UI design, prototyping, dan design system, serta Adobe XD dan Framer sesuai kebutuhan tim atau proyek.",
  },
  {
    q: "Apakah bisa kolaborasi dengan tim developer?",
    a: "Tentu. Desain disusun rapi dengan auto-layout, naming convention yang jelas, dan komponen terstruktur sehingga handoff ke developer berjalan lancar.",
  },
  {
    q: "Bagaimana cara menghubungi untuk diskusi proyek atau rekrutmen?",
    a: "Bisa langsung hubungi melalui WhatsApp di 082324347657 atau email ke mukhamadekoarifudin22@gmail.com.",
  },
];
