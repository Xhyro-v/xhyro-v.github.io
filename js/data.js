/* Single content source for both languages. Edit an entry here to update the rendered page. */
window.PORTFOLIO_DATA = {
  name: "Naufal Azhar",
  links: {
    email: "mailto:naufal.azhar.dev@gmail.com",
    emailText: "naufal.azhar.dev@gmail.com",
    github: "https://github.com/Xhyro-v",
    whatsapp: "https://wa.me/6283867884439",
    whatsappText: "+62 838-6788-4439",
    linkedin: "https://linkedin.com/in/Naufal%20Azhar",
    dicoding: "https://www.dicoding.com/users/naufal_azhar1231",
    cv: "cv.html"
  },
  roles: {
    dev: {
      order: ["achievements", "education", "experience", "projects", "demos", "skills"]
    },
    cp: {
      order: ["achievements", "education", "experience", "skills", "demos", "projects"]
    }
  },
  achievements: [
    {
      state: "recorded",
      title: "Belajar Dasar Pemrograman JavaScript",
      issuer: "Dicoding Indonesia",
      date: "2026-03-02",
      credentialId: "KEXLQ9G70PG2",
      url: "https://www.dicoding.com/certificates/KEXLQ9G70PG2"
    },
    {
      state: "recorded",
      title: "Belajar Dasar Pemrograman Web",
      issuer: "Dicoding Indonesia",
      date: "2026-02-16",
      credentialId: "NVP7NG40OZR0",
      url: "https://www.dicoding.com/certificates/NVP7NG40OZR0"
    },
    {
      state: "recorded",
      title: "Memulai Pemrograman dengan Python",
      issuer: "Dicoding Indonesia",
      date: "2026-01-25",
      credentialId: "2VX35Q0O3PYQ",
      url: "https://www.dicoding.com/certificates/2VX35Q0O3PYQ"
    },
    {
      state: "recorded",
      title: "Python Developer",
      issuer: "SoloLearn",
      date: "2026-01-17",
      credentialId: "CC-77NHTE87",
      url: null
    },
    {
      state: "queued",
      title: "USACO",
      target: {
        en: "Bronze → Baseline & Silver promotion",
        id: "Bronze → Baseline & Promo Silver"
      },
      deadline: {
        en: "Jan 8–11, Jan 29–Feb 1, Feb 19–22, 2027",
        id: "8–11 Jan, 29 Jan–1 Feb, 19–22 Feb 2027"
      },
      status: {
        en: "Not started",
        id: "Belum mulai"
      }
    },
    {
      state: "queued",
      title: "MIT Battlecode 2027",
      target: {
        en: "Gain XP",
        id: "Ambil XP"
      },
      deadline: {
        en: "Kickoff Jan 4, final Jan 31, 2027",
        id: "Kickoff 4 Jan, final 31 Jan 2027"
      },
      status: {
        en: "Not started",
        id: "Belum mulai"
      }
    },
    {
      state: "queued",
      title: "OSN 2027",
      target: {
        en: "Informatics or Mathematics",
        id: "Informatika atau Matematika"
      },
      deadline: {
        en: "Estimated registration Feb–May 2027; OSN-K June 2027 (official schedule unconfirmed)",
        id: "Estimasi pendaftaran Feb–Mei 2027; OSN-K Juni 2027 (jadwal resmi belum terkonfirmasi)"
      },
      status: {
        en: "Not started",
        id: "Belum mulai"
      }
    }
  ],
  education: {
    institution: "SMK Bina Mandiri",
    level: {
      en: "Vocational High School (SMK)",
      id: "Sekolah Menengah Kejuruan (SMK)"
    },
    major: {
      en: "Computer Network and Telecommunications Engineering (TJKT)",
      id: "Teknik Jaringan Komputer dan Telekomunikasi (TJKT)"
    },
    status: {
      en: "Active",
      id: "Aktif"
    },
    description: {
      en: "I study computer networking and systems fundamentals while independently exploring backend software engineering (Python, FastAPI, CLI, and databases).",
      id: "Saya mempelajari dasar jaringan komputer dan sistem, serta mengeksplorasi secara mandiri rekayasa perangkat lunak backend (Python, FastAPI, CLI, dan basis data)."
    }
  },
  experience: {
    entries: [],
    empty: {
      en: "I have no formal work, organization, or internship experience listed yet. My practical project work is documented in Projects.",
      id: "Saya belum memiliki pengalaman kerja, organisasi, atau magang yang tercatat. Pengalaman praktis berbasis proyek saya dokumentasikan di bagian Proyek."
    }
  },
  projects: [
    {
      id: "desa-kita",
      title: "Desa Kita",
      category: { en: "WEB APPLICATION / FASTAPI", id: "APLIKASI WEB / FASTAPI" },
      tags: ["FastAPI", "Python", "SQLite", "HTML/CSS"],
      problem: {
        en: "Desa Kita is a village citizen reporting web application I built to ease communication between residents and administrators. Users can read public announcements, submit reports, and track handling status through role-based dashboards.",
        id: "Desa Kita adalah aplikasi web pelaporan warga desa yang saya bangun untuk memudahkan komunikasi antara warga dan pengelola. Pengguna dapat membaca pengumuman publik, menyampaikan laporan, serta memantau status penanganannya melalui dashboard sesuai peran."
      },
      method: {
        en: "I use FastAPI (Python) to handle request flow and web application logic, with login/registration authentication and Admin/User role separation running across a multi-dashboard. The report lifecycle covers recording through handling-status tracking. SQLite stores relational data and HTML/CSS renders the interface.",
        id: "Saya menggunakan FastAPI (Python) untuk menangani alur permintaan dan logika aplikasi web, dengan autentikasi login/registrasi serta pemisahan hak akses Admin dan User yang berjalan pada multi-dashboard. Siklus laporan mencakup pencatatan hingga pelacakan status penanganan. SQLite menyimpan data relasional dan HTML/CSS menangani antarmuka."
      },
      data: {
        en: "I use SQLite for relational storage of citizen reports, announcements, accounts, and report statuses.",
        id: "Saya menggunakan SQLite untuk penyimpanan relasional laporan warga, pengumuman, akun, dan status laporan."
      },
      result: null,
      limits: null,
      repo: "https://github.com/Xhyro-v/Desa-Kita"
    },
    {
      id: "mini-market-insight",
      title: "Mini Market Insight",
      category: { en: "CLI UTILITY / FINANCE", id: "UTILITAS CLI / KEUANGAN" },
      tags: ["Python", "CLI", "JWT", "Rest API"],
      problem: {
        en: "Mini Market Insight is a command-line app I built to monitor cryptocurrency market movements. Users keep a personal watchlist and get decision support based on their average buy price.",
        id: "Mini Market Insight adalah aplikasi berbasis baris perintah (CLI) yang saya bangun untuk memantau pergerakan harga pasar kripto. Pengguna dapat menyimpan watchlist pribadi dan memperoleh referensi pertimbangan berdasarkan harga beli rata-rata."
      },
      method: {
        en: "The utility runs as a Python CLI for quick monitoring and analysis from the terminal. I implemented JWT token authentication to gate user features and connected an external REST API for live crypto market prices. Decision support compares current values with the user's average buy price.",
        id: "Utilitas ini berjalan sebagai CLI Python untuk pemantauan dan analisis cepat melalui terminal. Saya menerapkan autentikasi token JWT untuk membatasi akses fitur pengguna dan menghubungkan REST API eksternal untuk mengambil harga pasar kripto secara langsung. Dukungan keputusan membandingkan harga dengan harga beli rata-rata pengguna."
      },
      data: {
        en: "I use external crypto market prices from a REST API, along with user watchlists, JWT-protected account access, and average buy-price records.",
        id: "Saya menggunakan harga pasar kripto dari REST API eksternal, bersama watchlist pengguna, akses akun berbasis token JWT, dan catatan harga beli rata-rata."
      },
      result: null,
      limits: null,
      repo: "https://github.com/Xhyro-v/Mini-Market-Insight"
    },
    {
      id: "mini-school-system",
      title: "Mini School System",
      category: { en: "CLI SYSTEM / EDUCATION", id: "SISTEM CLI / PENDIDIKAN" },
      tags: ["Python", "CLI", "Data Logic"],
      problem: {
        en: "Mini School System is a terminal-based mini school management system I built to record student data, enter grades by NISN, and calculate student averages automatically.",
        id: "Mini School System adalah aplikasi manajemen sekolah sederhana berbasis terminal (CLI) yang saya bangun untuk mencatat data siswa, memasukkan nilai berdasarkan NISN, serta menghitung nilai rata-rata siswa secara otomatis."
      },
      method: {
        en: "I built it as a Python CLI focused on structured data handling and logic. Student identity is recorded as Nama, Umur, Gender, NISN, and Kelas, and NISN acts as the unique identifier mapping grades to students. GPA/average is calculated from stored grade records.",
        id: "Saya membangunnya sebagai CLI Python yang berfokus pada struktur dan logika pengelolaan data. Identitas siswa dicatat sebagai Nama, Umur, Gender, NISN, dan Kelas, dan NISN menjadi identitas unik untuk memetakan nilai ke siswa. GPA/rata-rata dihitung dari catatan nilai yang tersimpan."
      },
      data: {
        en: "I manage student records (Nama, Umur, Gender, NISN, Kelas) and grades keyed by NISN.",
        id: "Saya mengelola data siswa (Nama, Umur, Gender, NISN, Kelas) dan nilai yang dipetakan melalui NISN."
      },
      result: null,
      limits: null,
      repo: "https://github.com/Xhyro-v/School-System-cli"
    }
  ],
  stack: [
    {
      group: { en: "Programming Languages", id: "Bahasa Pemrograman" },
      items: [
        {
          name: "Python",
          context: {
            en: "Python is my main language for FastAPI APIs, data logic, and CLI utilities.",
            id: "Python adalah bahasa utama saya untuk API FastAPI, logika data, dan utilitas CLI."
          }
        },
        {
          name: "JavaScript",
          context: {
            en: "I use JavaScript for client-side interaction and DOM manipulation.",
            id: "JavaScript saya gunakan untuk interaksi sisi klien dan manipulasi DOM."
          }
        },
        {
          name: "HTML5 & CSS3",
          context: {
            en: "I use HTML5 & CSS3 for semantic web interface structure and responsive layout.",
            id: "HTML5 & CSS3 saya gunakan untuk struktur antarmuka web semantik dan tata letak responsif."
          }
        }
      ]
    },
    {
      group: { en: "Backend & API", id: "Backend & API" },
      items: [
        {
          name: "FastAPI",
          context: {
            en: "FastAPI is the Python backend framework I use in the Desa Kita web application.",
            id: "FastAPI adalah framework backend Python yang saya gunakan pada proyek aplikasi web Desa Kita."
          }
        },
        {
          name: "REST API & JWT Auth",
          context: {
            en: "I applied external data integration and token authentication in Mini Market Insight.",
            id: "Integrasi data eksternal dan autentikasi token saya terapkan pada Mini Market Insight."
          }
        }
      ]
    },
    {
      group: { en: "Databases", id: "Basis Data" },
      items: [
        {
          name: "SQLite",
          context: {
            en: "I use SQLite for lightweight relational storage in the web application.",
            id: "SQLite saya gunakan untuk penyimpanan data relasional ringan pada aplikasi web."
          }
        },
        {
          name: "PostgreSQL",
          context: {
            en: "PostgreSQL is a relational database I use for structured application needs.",
            id: "PostgreSQL adalah basis data relasional yang saya gunakan untuk kebutuhan aplikasi skala terstruktur."
          }
        },
        {
          name: "SQL",
          context: {
            en: "SQL is the relational query language I use.",
            id: "SQL adalah bahasa kueri relasional yang saya gunakan."
          }
        }
      ]
    },
    {
      group: { en: "Infrastructure & Tools", id: "Infrastruktur & Tools" },
      items: [
        {
          name: "Git & GitHub",
          context: {
            en: "I use Git & GitHub for version control and project repository documentation.",
            id: "Git & GitHub saya gunakan untuk kontrol versi kode dan dokumentasi repositori proyek."
          }
        },
        {
          name: "Railway & Netlify",
          context: {
            en: "Railway & Netlify are the deployment platforms I use for backend services and static sites.",
            id: "Railway & Netlify saya gunakan sebagai platform deployment untuk layanan backend dan situs statis."
          }
        }
      ]
    }
  ]
};
