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
      en: "Studies computer networking and systems fundamentals, with independent exploration of backend software engineering (Python, FastAPI, CLI, and databases).",
      id: "Mempelajari dasar jaringan komputer dan sistem, disertai eksplorasi mandiri di bidang rekayasa perangkat lunak backend (Python, FastAPI, CLI, dan basis data)."
    }
  },
  experience: {
    entries: [],
    empty: {
      en: "No formal work, organization, or internship experience is recorded in the source portfolio. Practical project work is documented in Projects.",
      id: "Belum ada pengalaman kerja, organisasi, atau magang yang tercatat di berkas sumber. Pengalaman praktis berbasis proyek terdokumentasi di bagian Proyek."
    }
  },
  projects: [
    {
      id: "desa-kita",
      title: "Desa Kita",
      category: { en: "WEB APPLICATION / FASTAPI", id: "APLIKASI WEB / FASTAPI" },
      tags: ["FastAPI", "Python", "SQLite", "HTML/CSS"],
      problem: {
        en: "A village citizen reporting web application to ease communication between residents and administrators. Users can read public announcements, submit reports, and track handling status through role-based dashboards.",
        id: "Aplikasi web pelaporan warga desa untuk memudahkan komunikasi antara warga dan pengelola. Pengguna dapat membaca pengumuman publik, menyampaikan laporan, serta memantau status penanganannya melalui dashboard sesuai peran."
      },
      method: {
        en: "FastAPI (Python) handles request flow and web application logic. Authentication (login/registration) and role separation between Admin and User run across a multi-dashboard. The report lifecycle covers recording through handling-status tracking. SQLite stores relational data and HTML/CSS renders the interface.",
        id: "FastAPI (Python) menangani alur permintaan dan logika aplikasi web. Autentikasi (login/registrasi) serta pemisahan hak akses Admin dan User berjalan pada multi-dashboard. Siklus laporan mencakup pencatatan hingga pelacakan status penanganan. SQLite menyimpan data relasional dan HTML/CSS menangani antarmuka."
      },
      data: {
        en: "SQLite relational storage for citizen reports, announcements, accounts, and report statuses.",
        id: "Penyimpanan relasional SQLite untuk laporan warga, pengumuman, akun, dan status laporan."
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
        en: "A command-line app to monitor cryptocurrency market movements. Users keep a personal watchlist and get decision support based on their average buy price.",
        id: "Aplikasi berbasis baris perintah (CLI) untuk memantau pergerakan harga pasar kripto. Pengguna dapat menyimpan watchlist pribadi dan memperoleh referensi pertimbangan berdasarkan harga beli rata-rata."
      },
      method: {
        en: "Python CLI utility for quick monitoring and analysis from the terminal. JWT token authentication gates user features. An external REST API supplies live crypto market prices. Decision support compares current values with the user's average buy price.",
        id: "Utilitas CLI Python untuk pemantauan dan analisis cepat melalui terminal. Autentikasi token JWT membatasi akses fitur pengguna. REST API eksternal mengambil harga pasar kripto secara langsung. Dukungan keputusan membandingkan harga dengan harga beli rata-rata pengguna."
      },
      data: {
        en: "External crypto market prices from a REST API; user watchlist, JWT-protected account access, and average buy-price records.",
        id: "Harga pasar kripto dari REST API eksternal; watchlist pengguna, akses akun berbasis token JWT, dan catatan harga beli rata-rata."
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
        en: "A terminal-based mini school management system to record student data, enter grades by NISN, and calculate student averages automatically.",
        id: "Aplikasi manajemen sekolah sederhana berbasis terminal (CLI) untuk mencatat data siswa, memasukkan nilai berdasarkan NISN, serta menghitung nilai rata-rata siswa secara otomatis."
      },
      method: {
        en: "Python CLI focused on structured data handling and logic. Student identity is recorded as Nama, Umur, Gender, NISN, and Kelas. NISN acts as the unique identifier mapping grades to students. GPA/average is calculated from stored grade records.",
        id: "CLI Python yang berfokus pada struktur dan logika pengelolaan data. Identitas siswa dicatat sebagai Nama, Umur, Gender, NISN, dan Kelas. NISN menjadi identitas unik untuk memetakan nilai ke siswa. GPA/rata-rata dihitung otomatis dari catatan nilai yang tersimpan."
      },
      data: {
        en: "Student records (Nama, Umur, Gender, NISN, Kelas) and grades keyed by NISN.",
        id: "Data siswa (Nama, Umur, Gender, NISN, Kelas) dan nilai yang dipetakan melalui NISN."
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
            en: "Main language for FastAPI APIs, data logic, and CLI utilities.",
            id: "Bahasa utama untuk API FastAPI, logika data, dan utilitas CLI."
          }
        },
        {
          name: "JavaScript",
          context: {
            en: "Client-side interaction and DOM manipulation.",
            id: "Interaksi sisi klien dan manipulasi DOM."
          }
        },
        {
          name: "HTML5 & CSS3",
          context: {
            en: "Semantic web interface structure and responsive layout.",
            id: "Struktur antarmuka web semantik dan tata letak responsif."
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
            en: "Python backend framework used in the Desa Kita web application.",
            id: "Framework backend Python pada proyek aplikasi web Desa Kita."
          }
        },
        {
          name: "REST API & JWT Auth",
          context: {
            en: "External data integration and token authentication in Mini Market Insight.",
            id: "Integrasi data eksternal dan autentikasi token pada Mini Market Insight."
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
            en: "Lightweight relational storage in the web application.",
            id: "Penyimpanan data relasional ringan pada aplikasi web."
          }
        },
        {
          name: "PostgreSQL",
          context: {
            en: "Relational database for structured application needs.",
            id: "Basis data relasional untuk kebutuhan aplikasi skala terstruktur."
          }
        },
        {
          name: "SQL",
          context: {
            en: "Relational query language listed among core languages in the source portfolio.",
            id: "Bahasa kueri relasional yang tercantum sebagai bahasa inti di portofolio sumber."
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
            en: "Version control and project repository documentation.",
            id: "Kontrol versi kode dan dokumentasi repositori proyek."
          }
        },
        {
          name: "Railway & Netlify",
          context: {
            en: "Deployment platforms for backend services and static sites.",
            id: "Platform deployment untuk layanan backend dan situs statis."
          }
        }
      ]
    }
  ]
};
