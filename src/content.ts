export type Lang = 'id' | 'en'

const repo = (name: string) => `https://github.com/ArmizaRahmaddion/${name}`

export const contact = {
  email: 'armizarahmaddion08@gmail.com',
  linkedin: 'https://www.linkedin.com/in/armiza-rahmaddion/',
  github: 'https://github.com/ArmizaRahmaddion',
  bikindigi: 'https://www.instagram.com/bikindigi.id/',
}

export type ProjectVisual = 'silanka' | 'digipos' | 'digiternak' | 'bikindigi' | 'bumil' | 'asclepius' | 'nusa'
export interface Project {
  visual: ProjectVisual
  name: string
  kind: string
  year: string
  stack: string
  text: string
  note?: string
  link?: string
  linkLabel?: string
}
export interface SmallProject {
  name: string
  year: string
  stack: string
  text: string
  link?: string
}
export interface Job {
  role: string
  place: string
  date: string
  points: string[]
}
export interface Org {
  name: string
  role: string
  date: string
  text?: string
  photos: { src: string; alt: string; w: number; h: number }[]
}

export interface Content {
  nav: { work: string; experience: string; skills: string; contact: string; menu: string; close: string }
  cv: { label: string; file: string }
  hero: { intro: string; see: string; photoAlt: string }
  story: [string, string, string]
  storyNote: string
  about: { statement: string; body: string; photoAlt: string; facts: { value: string; label: string }[] }
  projects: { title: string; more: string; code: string; list: Project[]; small: SmallProject[] }
  visuals: { low: string; mid: string; high: string; gallery: string; camera: string; analyze: string; silankaAlt: string; silankaHomeAlt: string; nusaAlt: string; phoneAlt: string; digiposAlt: string; digiposTableAlt: string; digiternakAlt: string; digiternakFeedAlt: string; bikindigiAlt: string; bikindigiHomeAlt: string }
  experience: { title: string; list: Job[] }
  orgs: { title: string; intro: string; list: Org[] }
  skills: { title: string; list: { name: string; items: string }[] }
  proof: { title: string; awards: string; awardList: { name: string; detail: string }[]; papers: string; paperList: { name: string; detail: string }[]; certs: string; certList: { issuer: string; items: string[] }[] }
  end: { title: string; text: string; places: { label: string; value: string }[]; photoAlt: string; top: string }
}

const id: Content = {
  nav: { work: 'Proyek', experience: 'Pengalaman', skills: 'Keahlian', contact: 'Kontak', menu: 'Buka menu', close: 'Tutup menu' },
  cv: { label: 'Unduh CV', file: 'cv/CV-Armiza-Rahmaddion-ID.pdf' },
  hero: {
    intro: 'Founder bikindigi, pengembang web dan Android. Saya mengubah kerja manual menjadi sistem digital',
    see: 'Lihat proyek',
    photoAlt: 'Armiza Rahmaddion memakai toga wisuda',
  },
  story: ['Nota, stok, dan laporan masih dikerjakan manual', 'Saya mulai dari masalahnya, bukan teknologinya', 'Karena itu saya mendirikan bikindigi'],
  storyNote: 'Website dan sistem digital untuk bisnis, sekolah, instansi, dan organisasi',
  about: {
    statement: 'Founder bikindigi yang menulis kode, merancang antarmuka, dan terbiasa memimpin tim',
    body: 'Lewat bikindigi, saya membangun website dan sistem digital, termasuk produk sendiri seperti digiPOS dan digiternak. Saya lulusan Sistem Informasi Universitas Muhammadiyah Riau dan pernah menjadi Wakil Presiden Mahasiswa.',
    photoAlt: 'Potret hitam putih Armiza Rahmaddion',
    facts: [
      { value: '3,77', label: 'IPK dari 4,00, lulus Cum Laude' },
      { value: '3', label: 'sertifikat kompetensi BNSP' },
      { value: '2', label: 'artikel di jurnal SINTA' },
    ],
  },
  projects: {
    title: 'Proyek',
    more: 'Proyek lainnya',
    code: 'Lihat kode',
    list: [
      { visual: 'bikindigi', name: 'bikindigi', kind: 'Website perusahaan dan CRM dalam satu sistem', year: '2026', stack: 'Laravel, MySQL, Tailwind CSS', text: 'Usaha digital yang saya dirikan. Formulir konsultasi di website langsung menjadi calon klien di CRM. Dari situ tim memindahkan tahapnya, mencatat komunikasi, dan melihat follow-up yang terlambat.', note: 'Data CRM pada gambar adalah contoh', link: contact.bikindigi, linkLabel: 'Instagram bikindigi' },
      { visual: 'digipos', name: 'digiPOS', kind: 'Produk bikindigi, aplikasi kasir kafe dan restoran', year: '2026', stack: 'TypeScript, React Native, NestJS, Next.js, PostgreSQL', text: 'Kasir di tablet dan HP Android yang tetap melayani saat internet mati. Transaksi disimpan di perangkat dulu, lalu dikirim ke server saat koneksi kembali. Pemilik mengatur menu, stok, dan laporan dari back office di browser.', note: 'Masih dikembangkan, gambar adalah rancangan layar' },
      { visual: 'digiternak', name: 'digiternak', kind: 'Produk bikindigi, aplikasi Android catatan ternak', year: '2026', stack: 'Flutter, SQLite', text: 'Mencatat ternak, mengingatkan jadwal pakan dan vaksin, dan membuat laporan PDF tanpa internet. Layar utamanya langsung menampilkan tugas kandang hari ini.', note: 'Dijual dengan sistem sekali beli, gambar memakai data contoh' },
      { visual: 'silanka', name: 'SILANKA', kind: 'Sistem informasi administrasi nagari', year: '2025', stack: 'Laravel, MySQL', text: 'Sistem web untuk digitalisasi layanan administrasi Nagari Koto Alam, Kab. Lima Puluh Kota. Saya kerjakan dari awal sampai akhir saat magang, mulai dari analisis kebutuhan hingga deployment.' },
      { visual: 'bumil', name: 'Peduli Bumil', kind: 'Aplikasi Android risiko kehamilan', year: '2024', stack: 'Kotlin, Machine Learning', text: 'Capstone tim di Bangkit Academy yang mengklasifikasikan risiko kehamilan menjadi rendah, sedang, atau tinggi.', note: 'Top 50 Best Capstone Product' },
      { visual: 'asclepius', name: 'Asclepius', kind: 'Aplikasi Android deteksi kanker kulit', year: '2024', stack: 'Kotlin, TensorFlow Lite', text: 'Mendeteksi kanker kulit dari foto kamera atau galeri. Model klasifikasi gambarnya berjalan langsung di perangkat.', link: repo('AppDeteksiKanker') },
      { visual: 'nusa', name: 'NUSA Corporate', kind: 'Website korporat dengan CMS', year: '2026', stack: 'Laravel', text: 'Website untuk perusahaan distribusi dan industri, dengan CMS, hak akses berbasis peran, serta halaman yang dioptimalkan untuk SEO dan lead generation.', link: repo('nusa-corporate') },
    ],
    small: [
      { name: 'Road 17 Barbershop', year: '2024', stack: 'Web', text: 'Booking online untuk pelanggan, pengelolaan jadwal dan layanan untuk barbershop. Terbit di jurnal JATI.' },
      { name: 'PT Agung Selaras Group', year: '2024', stack: 'Web', text: 'Penjualan rumah dari katalog unit sampai pencatatan pembeli. Terbit di jurnal JIF.' },
      { name: 'E-Commerce Web App', year: '2024', stack: 'Laravel, Blade', text: 'Toko online sederhana dengan katalog, keranjang, dan alur pemesanan.', link: repo('E-Commerce-Sederhana') },
      { name: 'Analisis Data E-Commerce', year: '2025', stack: 'Python, Pandas, Seaborn', text: 'Sekitar 100.000 pesanan dari dataset publik, dari data wrangling sampai rekomendasi bisnis.' },
    ],
  },
  visuals: { low: 'Rendah', mid: 'Sedang', high: 'Tinggi', gallery: 'Galeri', camera: 'Kamera', analyze: 'Analyze', silankaAlt: 'Halaman admin Permintaan Surat di SILANKA', silankaHomeAlt: 'Beranda SILANKA', nusaAlt: 'Beranda website NUSA Corporate', phoneAlt: 'Ilustrasi layar Asclepius: foto kulit dengan tombol Galeri, Kamera, dan Analyze', digiposAlt: 'Rancangan layar pemesanan digiPOS', digiposTableAlt: 'Rancangan denah meja digiPOS', digiternakAlt: 'Beranda digiternak dengan tugas kandang hari ini', digiternakFeedAlt: 'Daftar tugas pakan di digiternak', bikindigiAlt: 'Dashboard CRM bikindigi', bikindigiHomeAlt: 'Halaman depan website bikindigi' },
  experience: {
    title: 'Pengalaman',
    list: [
      { role: 'Founder', place: 'bikindigi', date: '2026 – sekarang', points: ['Mendirikan bikindigi, yang membuat website dan sistem digital untuk bisnis, sekolah, instansi, dan organisasi.', 'Mengembangkan produk sendiri: digiternak untuk peternak, serta digiPOS untuk kafe dan restoran.'] },
      { role: 'Software Engineer Intern', place: 'Nagari Koto Alam, Sumatera Barat', date: 'Apr 2025 – Okt 2025', points: ['Membangun SILANKA sebagai full stack developer dengan Laravel dan MySQL.', 'Menangani seluruh tahap SDLC: analisis kebutuhan bersama pemerintah nagari, perancangan, implementasi, dan deployment.'] },
      { role: 'Human Resources Development Officer', place: 'Nexus Hub, magang hybrid', date: 'Agt 2025 – Okt 2025', points: ['Mengelola rekrutmen, onboarding, kompensasi, dan hubungan anggota komunitas teknologi.', 'Menginisiasi dan menyelenggarakan pelatihan teknologi yang relevan dengan industri.'] },
      { role: 'Machine Learning Engineer Cohort', place: 'Coding Camp powered by DBS Foundation', date: 'Feb 2025 – Jun 2025', points: ['Membangun model klasifikasi gambar penyakit kulit bersama tim dengan Python.'] },
      { role: 'Mobile Development Cohort', place: 'Bangkit Academy, Kampus Merdeka', date: 'Sep 2024 – Jan 2025', points: ['Menyelesaikan program intensif Android dengan Kotlin.', 'Ikut mengembangkan Peduli Bumil, terpilih sebagai Top 50 Best Capstone Product.'] },
    ],
  },
  orgs: {
    title: 'Organisasi',
    intro: 'Tempat saya belajar koordinasi, advokasi, dan mengambil keputusan bersama',
    list: [
      { name: 'BEM KM UMRI', role: 'Wakil Presiden Mahasiswa', date: 'Des 2025 – Nov 2026', text: 'Mendampingi Presiden Mahasiswa, mengawasi program kerja, dan mengoordinasikan kolaborasi lintas kementerian.', photos: [{ src: 'bem3', alt: 'Armiza berbicara dengan mikrofon di sebuah forum', w: 768, h: 513 }, { src: 'bem4', alt: 'Armiza memegang bendera di antara mahasiswa lain', w: 360, h: 640 }] },
      { name: 'IMSII', role: 'Staf Pendidikan, Riset & Teknologi', date: 'Feb 2025 – Jul 2026', text: 'Ikatan Mahasiswa Sistem Informasi Indonesia.', photos: [{ src: 'imsii', alt: 'Armiza bersama rekan IMSII', w: 576, h: 1024 }] },
      { name: 'GenBI UMRI', role: 'Staf Pengabdian Masyarakat', date: 'Apr 2024 – Jan 2025', text: 'Komunitas penerima beasiswa Bank Indonesia.', photos: [{ src: 'genbi', alt: 'Anggota GenBI UMRI pada acara family gathering', w: 512, h: 342 }] },
      { name: 'HIMASI UMRI', role: 'Kepala Divisi Kaderisasi & Advokasi', date: 'Jan 2023 – Sep 2024', text: 'Himpunan Mahasiswa Sistem Informasi.', photos: [{ src: 'himasi2', alt: 'Armiza berpidato di podium saat kunjungan lembaga', w: 420, h: 560 }, { src: 'himasi3', alt: 'Armiza memimpin musyawarah besar HIMASI', w: 896, h: 504 }] },
    ],
  },
  skills: {
    title: 'Keahlian',
    list: [
      { name: 'Frontend', items: 'HTML, CSS, JavaScript, TypeScript, React, Next.js, Tailwind CSS, Bootstrap, Alpine.js, three.js, GSAP' },
      { name: 'Backend', items: 'PHP, Laravel, Blade, NestJS, REST API, MySQL, PostgreSQL, SQLite, Drizzle ORM' },
      { name: 'Mobile', items: 'Kotlin, Android Studio, Flutter, React Native, Expo, TensorFlow Lite' },
      { name: 'Data & ML', items: 'Python, Pandas, Matplotlib, Seaborn, TensorFlow, SQL, Google Colab' },
      { name: 'Desain & analisis', items: 'UI/UX di Figma, analisis sistem, analisis kebutuhan, SDLC' },
      { name: 'Alat kerja', items: 'Git, GitHub, GitHub Actions, Docker, Vite, Vitest, VS Code, Laragon, Google Workspace, Microsoft Office' },
    ],
  },
  proof: {
    title: 'Pencapaian',
    awards: 'Penghargaan',
    awardList: [
      { name: 'Lulusan Cum Laude', detail: 'Universitas Muhammadiyah Riau, 2026' },
      { name: 'Top 50 Best Capstone Product', detail: 'Bangkit Academy, 2025' },
      { name: 'Beasiswa Bank Indonesia', detail: 'GenBI, dua periode' },
    ],
    papers: 'Publikasi',
    paperList: [
      { name: 'Design and Development of a Booking Information System for Road 17 Barbershop', detail: 'JATI Vol. 8 No. 4, 2024, SINTA 4' },
      { name: 'Design of a Web-Based House Sales Information System at PT. Agung Selaras Group Pekanbaru', detail: 'JIF Vol. 12 No. 01, 2024, SINTA 5' },
    ],
    certs: 'Sertifikasi',
    certList: [
      { issuer: 'BNSP', items: ['Junior Web Developer, 2026', 'UI/UX Designer, 2026', 'Operator Komputer Muda, 2025'] },
      { issuer: 'Bangkit & Kampus Merdeka', items: ['Lulusan Mobile Development, 2024', 'Studi Independen Bersertifikat Batch 7'] },
      { issuer: 'Dicoding', items: ['Pengembangan Aplikasi Android Intermediate', 'Penerapan Machine Learning untuk Android', 'Analisis Data dengan Python', 'Dasar SQL', 'dan 9 kelas lainnya'] },
      { issuer: 'Komdigi & MySkill', items: ['Konsep Pemrograman, 2025', 'Figma UI/UX, Frontend, Analisis Data, 2023'] },
    ],
  },
  end: { title: 'Mari bekerja sama', text: 'Terbuka untuk proyek lewat bikindigi dan peluang kerja', places: [{ label: 'Domisili', value: 'Batam, Kepulauan Riau' }, { label: 'Lokasi kerja', value: 'Remote, Batam, Pekanbaru, Jakarta, Bekasi' }], photoAlt: 'Armiza Rahmaddion mengenakan jas hitam', top: 'Kembali ke atas' },
}

const en: Content = {
  nav: { work: 'Work', experience: 'Experience', skills: 'Skills', contact: 'Contact', menu: 'Open menu', close: 'Close menu' },
  cv: { label: 'Download CV', file: 'cv/CV-Armiza-Rahmaddion-EN.pdf' },
  hero: { intro: 'Founder of bikindigi, web and Android developer. I turn manual work into digital systems', see: 'See projects', photoAlt: 'Armiza Rahmaddion in graduation dress' },
  story: ['Receipts, stock and reports are still done by hand', 'I start from the problem, not the technology', 'That is why I founded bikindigi'],
  storyNote: 'Websites and digital systems for businesses, schools, institutions and organizations',
  about: {
    statement: 'The founder of bikindigi, who writes code, designs interfaces and is used to leading teams',
    body: 'Through bikindigi I build websites and digital systems, including our own products such as digiPOS and digiternak. I hold an Information Systems degree from Universitas Muhammadiyah Riau, where I also served as Student Vice President.',
    photoAlt: 'Black and white portrait of Armiza Rahmaddion',
    facts: [
      { value: '3.77', label: 'GPA out of 4.00, Cum Laude' },
      { value: '3', label: 'BNSP competency certificates' },
      { value: '2', label: 'papers in SINTA journals' },
    ],
  },
  projects: {
    title: 'Projects',
    more: 'More projects',
    code: 'View code',
    list: [
      { visual: 'bikindigi', name: 'bikindigi', kind: 'Company website and CRM in one system', year: '2026', stack: 'Laravel, MySQL, Tailwind CSS', text: 'The digital business I founded. A consultation form on the website becomes a lead in the CRM right away. The team then moves it through each stage, logs communication and sees overdue follow-ups.', note: 'CRM shown with sample data', link: contact.bikindigi, linkLabel: 'bikindigi on Instagram' },
      { visual: 'digipos', name: 'digiPOS', kind: 'A bikindigi product, point of sale for cafes and restaurants', year: '2026', stack: 'TypeScript, React Native, NestJS, Next.js, PostgreSQL', text: 'A cashier app for Android tablets and phones that keeps serving when the internet is down. Transactions are saved on the device first, then sent to the server once it reconnects. Owners manage the menu, stock and reports from a web back office.', note: 'In development, images are screen designs' },
      { visual: 'digiternak', name: 'digiternak', kind: 'A bikindigi product, livestock records for Android', year: '2026', stack: 'Flutter, SQLite', text: "Records livestock, reminds farmers of feeding and vaccine schedules, and creates PDF reports without internet. The home screen opens on today's barn tasks.", note: 'Sold as a one-time purchase, shown with sample data' },
      { visual: 'silanka', name: 'SILANKA', kind: 'Village administration system', year: '2025', stack: 'Laravel, MySQL', text: 'A web system that digitalizes administrative services for Nagari Koto Alam, West Sumatra. I built it end to end during my internship, from requirements analysis to deployment.' },
      { visual: 'bumil', name: 'Peduli Bumil', kind: 'Pregnancy risk Android app', year: '2024', stack: 'Kotlin, Machine Learning', text: 'A team capstone at Bangkit Academy that classifies pregnancy risk as low, medium or high.', note: 'Top 50 Best Capstone Product' },
      { visual: 'asclepius', name: 'Asclepius', kind: 'Skin cancer detection Android app', year: '2024', stack: 'Kotlin, TensorFlow Lite', text: 'Detects skin cancer from a camera or gallery photo. The image classification model runs on the device itself.', link: repo('AppDeteksiKanker') },
      { visual: 'nusa', name: 'NUSA Corporate', kind: 'Corporate website with CMS', year: '2026', stack: 'Laravel', text: 'A website for a distribution and industrial company, with a CMS, role-based access control, and pages built for SEO and lead generation.', link: repo('nusa-corporate') },
    ],
    small: [
      { name: 'Road 17 Barbershop', year: '2024', stack: 'Web', text: 'Online booking for customers, schedule and service management for the shop. Published in JATI.' },
      { name: 'PT Agung Selaras Group', year: '2024', stack: 'Web', text: 'Housing sales from unit catalog to buyer records. Published in JIF.' },
      { name: 'E-Commerce Web App', year: '2024', stack: 'Laravel, Blade', text: 'A simple online store with a catalog, cart and order flow.', link: repo('E-Commerce-Sederhana') },
      { name: 'E-Commerce Data Analysis', year: '2025', stack: 'Python, Pandas, Seaborn', text: 'About 100,000 orders from a public dataset, from data wrangling to business recommendations.' },
    ],
  },
  visuals: { low: 'Low', mid: 'Medium', high: 'High', gallery: 'Galeri', camera: 'Kamera', analyze: 'Analyze', silankaAlt: 'The letter requests admin page in SILANKA', silankaHomeAlt: 'SILANKA home page', nusaAlt: 'NUSA Corporate home page', phoneAlt: 'Illustration of the Asclepius screen: a skin photo with Gallery, Camera and Analyze buttons', digiposAlt: 'digiPOS order screen design', digiposTableAlt: 'digiPOS table layout design', digiternakAlt: "digiternak home screen with today's barn tasks", digiternakFeedAlt: 'Feeding task list in digiternak', bikindigiAlt: 'bikindigi CRM dashboard', bikindigiHomeAlt: 'bikindigi website home page' },
  experience: {
    title: 'Experience',
    list: [
      { role: 'Founder', place: 'bikindigi', date: '2026 – present', points: ['Founded bikindigi, which builds websites and digital systems for businesses, schools, institutions and organizations.', 'Developing our own products: digiternak for livestock farmers, and digiPOS for cafes and restaurants.'] },
      { role: 'Software Engineer Intern', place: 'Nagari Koto Alam, West Sumatra', date: 'Apr 2025 – Oct 2025', points: ['Built SILANKA as a full stack developer with Laravel and MySQL.', 'Handled the full SDLC: requirements analysis with the nagari government, design, implementation and deployment.'] },
      { role: 'Human Resources Development Officer', place: 'Nexus Hub, hybrid internship', date: 'Aug 2025 – Oct 2025', points: ['Managed recruitment, onboarding, compensation and member relations for a tech community.', 'Initiated and ran training sessions on industry-relevant technologies.'] },
      { role: 'Machine Learning Engineer Cohort', place: 'Coding Camp powered by DBS Foundation', date: 'Feb 2025 – Jun 2025', points: ['Built a skin disease image classification model in Python together with a team.'] },
      { role: 'Mobile Development Cohort', place: 'Bangkit Academy, Kampus Merdeka', date: 'Sep 2024 – Jan 2025', points: ['Completed an intensive Android program with Kotlin.', 'Co-developed Peduli Bumil, selected as a Top 50 Best Capstone Product.'] },
    ],
  },
  orgs: {
    title: 'Leadership',
    intro: 'Where I learned coordination, advocacy and making decisions together',
    list: [
      { ...id.orgs.list[0], role: 'Student Vice President', date: 'Dec 2025 – Nov 2026', text: 'Supported the Student President, monitored work programs and coordinated collaboration across ministries.', photos: [{ src: 'bem3', alt: 'Armiza speaking into a microphone at a forum', w: 768, h: 513 }, { src: 'bem4', alt: 'Armiza holding a flag among other students', w: 360, h: 640 }] },
      { ...id.orgs.list[1], role: 'Staff, Education, Research & Technology', text: 'Indonesian Information Systems Student Association.', photos: [{ src: 'imsii', alt: 'Armiza with an IMSII colleague', w: 576, h: 1024 }] },
      { ...id.orgs.list[2], role: 'Community Service Staff', text: 'Bank Indonesia scholarship community.', photos: [{ src: 'genbi', alt: 'GenBI UMRI members at a family gathering', w: 512, h: 342 }] },
      { ...id.orgs.list[3], role: 'Head of Cadre Development & Advocacy', text: 'Information Systems Student Association.', photos: [{ src: 'himasi2', alt: 'Armiza speaking at a podium', w: 420, h: 560 }, { src: 'himasi3', alt: 'Armiza chairing the HIMASI general assembly', w: 896, h: 504 }] },
    ],
  },
  skills: {
    title: 'Skills',
    list: [
      { name: 'Frontend', items: 'HTML, CSS, JavaScript, TypeScript, React, Next.js, Tailwind CSS, Bootstrap, Alpine.js, three.js, GSAP' },
      { name: 'Backend', items: 'PHP, Laravel, Blade, NestJS, REST APIs, MySQL, PostgreSQL, SQLite, Drizzle ORM' },
      { name: 'Mobile', items: 'Kotlin, Android Studio, Flutter, React Native, Expo, TensorFlow Lite' },
      { name: 'Data & ML', items: 'Python, Pandas, Matplotlib, Seaborn, TensorFlow, SQL, Google Colab' },
      { name: 'Design & analysis', items: 'UI/UX in Figma, systems analysis, requirements analysis, SDLC' },
      { name: 'Tools', items: 'Git, GitHub, GitHub Actions, Docker, Vite, Vitest, VS Code, Laragon, Google Workspace, Microsoft Office' },
    ],
  },
  proof: {
    title: 'Achievements',
    awards: 'Awards',
    awardList: [
      { name: 'Cum Laude graduate', detail: 'Universitas Muhammadiyah Riau, 2026' },
      { name: 'Top 50 Best Capstone Product', detail: 'Bangkit Academy, 2025' },
      { name: 'Bank Indonesia Scholarship', detail: 'GenBI, two periods' },
    ],
    papers: 'Publications',
    paperList: id.proof.paperList,
    certs: 'Certifications',
    certList: [
      { issuer: 'BNSP', items: ['Junior Web Developer, 2026', 'UI/UX Designer, 2026', 'Junior Computer Operator, 2025'] },
      { issuer: 'Bangkit & Kampus Merdeka', items: ['Mobile Development graduate, 2024', 'Certified Independent Study Batch 7'] },
      { issuer: 'Dicoding', items: ['Android Developer Intermediate', 'Machine Learning for Android', 'Data Analysis with Python', 'SQL Fundamentals', 'and 9 more courses'] },
      { issuer: 'Komdigi & MySkill', items: ['Programming Concepts, 2025', 'Figma UI/UX, Frontend, Data Analysis, 2023'] },
    ],
  },
  end: { title: "Let's work together", text: 'Open to projects through bikindigi and to job opportunities', places: [{ label: 'Based in', value: 'Batam, Riau Islands, Indonesia' }, { label: 'Work locations', value: 'Remote, Batam, Pekanbaru, Jakarta, Bekasi' }], photoAlt: 'Armiza Rahmaddion in a black suit', top: 'Back to top' },
}

export const content: Record<Lang, Content> = { id, en }
