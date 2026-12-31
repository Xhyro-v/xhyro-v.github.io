/**
 * DATA PROYEK
 * Untuk menambah proyek secara manual tanpa form modal,
 * tambahkan objek baru ke dalam array `projectsData` di bawah ini.
 * Field `overview`, `technicalDetails`, `architectureNodes`, `filterGroup`,
 * dan `originLabel` bersifat opsional (fallback otomatis tersedia).
 */
const projectsData = [
    {
        id: "proj-1",
        title: "Desa Kita",
        category: "WEB APPLICATION / FASTAPI",
        filterGroup: "web",
        originLabel: "Sumber proyek belum dirinci",
        description: "A Simple citizen reporting web application built using FastAPI for seamless civic communication.",
        overview: "Aplikasi web pelaporan warga desa untuk memudahkan komunikasi antara warga dan pengelola. Pengguna dapat membaca pengumuman publik, menyampaikan laporan, serta memantau status penanganannya melalui dashboard sesuai peran.",
        features: [
            "Authentikasi (login/registrasi)",
            "Role Management (Admin/User)",
            "Pengumuman publik & Multi Dashboard",
            "Report System, management and status tracking"
        ],
        technicalDetails: [
            "Sisi server dibangun dengan FastAPI (Python) untuk menangani alur permintaan dan logika aplikasi web.",
            "Menerapkan autentikasi (login/registrasi) serta pemisahan hak akses antara peran Admin dan User pada multi-dashboard.",
            "Mendukung siklus pengelolaan laporan warga mulai dari pencatatan hingga pelacakan status penanganan.",
            "Menggunakan basis data SQLite untuk penyimpanan data relasional dan HTML/CSS sebagai antarmuka pengguna."
        ],
        architectureNodes: [
            { title: "Browser (HTML/CSS)", sub: "Antarmuka User & Admin", accent: false },
            { title: "FastAPI (Python)", sub: "Auth, Role & Laporan", accent: true },
            { title: "SQLite", sub: "Penyimpanan Data", accent: false }
        ],
        bidirectionalSecondArrow: false,
        tags: ["FastAPI", "Python", "SQLite", "HTML/CSS"],
        githubUrl: "https://github.com/Xhyro-v/Desa-Kita.git"
    },
    {
        id: "proj-2",
        title: "Mini Market Insight",
        category: "CLI UTILITY / FINANCE",
        filterGroup: "cli",
        originLabel: "Sumber proyek belum dirinci",
        description: "CLI based application tracking market application built with Python for real-time analysis.",
        overview: "Aplikasi berbasis baris perintah (CLI) untuk memantau pergerakan harga pasar kripto secara langsung. Pengguna dapat menyimpan daftar pantau pribadi (watchlist) dan memperoleh referensi pertimbangan berdasarkan harga beli rata-rata.",
        features: [
            "Auth JWT integration",
            "Personalized Watchlist system",
            "Real-time Crypto market price tracking",
            "Decision support based on user buy averages"
        ],
        technicalDetails: [
            "Berjalan sebagai utilitas CLI berbasis Python untuk pemantauan dan analisis cepat melalui terminal.",
            "Mengintegrasikan autentikasi berbasis token JWT pada akses fitur pengguna.",
            "Terhubung ke REST API eksternal untuk mengambil data harga pasar kripto secara langsung.",
            "Menerapkan logika pendukung keputusan berdasarkan perbandingan terhadap harga beli rata-rata (buy average) pengguna."
        ],
        architectureNodes: [
            { title: "Terminal (CLI)", sub: "Input & Watchlist", accent: false },
            { title: "Python App", sub: "JWT & Buy Average", accent: true },
            { title: "REST API", sub: "Data Harga Kripto", accent: false }
        ],
        bidirectionalSecondArrow: true,
        tags: ["Python", "CLI", "JWT", "Rest API"],
        githubUrl: "https://github.com/Xhyro-v/Mini-Market-Insight"
    },
    {
        id: "proj-3",
        title: "Mini School System",
        category: "CLI SYSTEM / EDUCATION",
        filterGroup: "cli",
        originLabel: "Sumber proyek belum dirinci",
        description: "CLI based application providing mini school system management and grading logic.",
        overview: "Aplikasi manajemen sekolah sederhana berbasis terminal (CLI) untuk mencatat data siswa, memasukkan nilai berdasarkan NISN, serta menghitung nilai rata-rata siswa secara otomatis.",
        features: [
            "Add student details (Nama, Umur, Gender, NISN, Kelas)",
            "Grade assignment system using NISN as unique Identifier",
            "Automated student GPA/average calculation"
        ],
        technicalDetails: [
            "Dibangun dengan Python sebagai sistem CLI yang berfokus pada struktur dan logika pengelolaan data.",
            "Mencatat identitas siswa terstruktur (Nama, Umur, Gender, NISN, dan Kelas).",
            "Menggunakan NISN sebagai identitas unik (unique identifier) saat memetakan nilai ke data siswa.",
            "Menghitung nilai rata-rata (GPA/average) siswa secara otomatis dari catatan nilai yang tersimpan."
        ],
        architectureNodes: [
            { title: "Terminal (CLI)", sub: "Input Data & Nilai", accent: false },
            { title: "Data Logic (Python)", sub: "Identifikasi via NISN", accent: true },
            { title: "Output Nilai", sub: "Rata-rata / GPA Siswa", accent: false }
        ],
        bidirectionalSecondArrow: false,
        tags: ["Python", "CLI", "Data Logic"],
        githubUrl: "https://github.com/Xhyro-v/School-System-cli"
    }
];

const CUSTOM_STORAGE_KEY = "custom_projects";
const THEME_STORAGE_KEY = "theme_preference";
const SVG_NS = "http://www.w3.org/2000/svg";

let activeFilter = "all";
let lastFocusedElement = null;

// Tandai JS aktif agar fallback .reveal tetap aman jika JS dinonaktifkan
document.documentElement.classList.add("js-ready");

document.addEventListener("DOMContentLoaded", () => {
    initThemeSystem();
    initProjectFilters();
    initProjectSystem();
    initModalEvents();
    initScrollReveal();
    initScrollSpy();
});

/* --------------------------------------------------------------------------
   1. Theme Toggle & prefers-color-scheme Sync
   -------------------------------------------------------------------------- */
function initThemeSystem() {
    const toggleBtn = document.getElementById("theme-toggle");
    if (!toggleBtn) return;

    const currentTheme = document.documentElement.getAttribute("data-theme") === "dark" ? "dark" : "light";
    applyThemeUI(toggleBtn, currentTheme);

    toggleBtn.addEventListener("click", () => {
        const isDark = document.documentElement.getAttribute("data-theme") === "dark";
        const nextTheme = isDark ? "light" : "dark";
        document.documentElement.setAttribute("data-theme", nextTheme);
        applyThemeUI(toggleBtn, nextTheme);

        try {
            localStorage.setItem(THEME_STORAGE_KEY, nextTheme);
        } catch (err) {
            // Abaikan error penyimpanan pada mode privat yang ketat
        }
    });

    if (window.matchMedia) {
        const mediaQuery = window.matchMedia("(prefers-color-scheme: dark)");
        const handleSystemChange = (event) => {
            try {
                const saved = localStorage.getItem(THEME_STORAGE_KEY);
                if (saved === "light" || saved === "dark") return;
            } catch (err) {
                // Lanjutkan mengikuti preferensi sistem
            }
            const nextTheme = event.matches ? "dark" : "light";
            document.documentElement.setAttribute("data-theme", nextTheme);
            applyThemeUI(toggleBtn, nextTheme);
        };

        if (typeof mediaQuery.addEventListener === "function") {
            mediaQuery.addEventListener("change", handleSystemChange);
        } else if (typeof mediaQuery.addListener === "function") {
            mediaQuery.addListener(handleSystemChange);
        }
    }
}

function applyThemeUI(button, theme) {
    const isDark = theme === "dark";
    const labelEl = button.querySelector(".theme-label");
    const svgEl = button.querySelector(".theme-icon-svg");

    button.setAttribute("aria-pressed", String(isDark));
    button.setAttribute("aria-label", isDark ? "Ubah ke mode terang" : "Ubah ke mode gelap");

    if (labelEl) {
        labelEl.textContent = isDark ? "Mode Terang" : "Mode Gelap";
    }

    if (svgEl) {
        while (svgEl.firstChild) {
            svgEl.removeChild(svgEl.firstChild);
        }
        if (isDark) {
            // Ikon matahari (klik untuk beralih ke mode terang)
            const circle = document.createElementNS(SVG_NS, "circle");
            circle.setAttribute("cx", "12");
            circle.setAttribute("cy", "12");
            circle.setAttribute("r", "4");
            const rays = document.createElementNS(SVG_NS, "path");
            rays.setAttribute("d", "M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M4.93 19.07l1.41-1.41M17.66 6.34l1.41-1.41");
            svgEl.appendChild(circle);
            svgEl.appendChild(rays);
        } else {
            // Ikon bulan sabit (klik untuk beralih ke mode gelap)
            const moon = document.createElementNS(SVG_NS, "path");
            moon.setAttribute("d", "M21 12.79A9 9 0 1 1 11.21 3a7 7 0 0 0 9.79 9.79z");
            svgEl.appendChild(moon);
        }
    }
}

/* --------------------------------------------------------------------------
   2. Project Filtering & Rendering (Safe DOM API — Tanpa innerHTML)
   -------------------------------------------------------------------------- */
function initProjectFilters() {
    const filterButtons = document.querySelectorAll(".filter-btn");
    if (filterButtons.length === 0) return;

    filterButtons.forEach((btn) => {
        btn.addEventListener("click", () => {
            activeFilter = btn.dataset.filter || "all";

            filterButtons.forEach((other) => {
                const isSelected = other === btn;
                other.classList.toggle("is-active", isSelected);
                other.setAttribute("aria-pressed", String(isSelected));
            });

            initProjectSystem();
        });
    });
}

function getCustomProjects() {
    try {
        const raw = localStorage.getItem(CUSTOM_STORAGE_KEY);
        if (!raw) return [];
        const parsed = JSON.parse(raw);
        if (!Array.isArray(parsed)) return [];
        return parsed.filter((item) => item && typeof item === "object" && typeof item.title === "string");
    } catch (err) {
        console.error("Gagal membaca proyek lokal dari localStorage:", err);
        return [];
    }
}

function saveCustomProjects(list) {
    try {
        localStorage.setItem(CUSTOM_STORAGE_KEY, JSON.stringify(list));
    } catch (err) {
        console.error("Gagal menyimpan proyek lokal ke localStorage:", err);
    }
}

function detectFilterGroup(project) {
    if (project.filterGroup === "web" || project.filterGroup === "cli") {
        return project.filterGroup;
    }
    const text = `${project.category || ""} ${(project.tags || []).join(" ")}`.toLowerCase();
    if (text.includes("cli") || text.includes("terminal")) return "cli";
    if (text.includes("web") || text.includes("fastapi") || text.includes("api") || text.includes("http")) return "web";
    return "other";
}

function sanitizeExternalUrl(rawUrl) {
    if (typeof rawUrl !== "string") return "";
    const trimmed = rawUrl.trim();
    if (!trimmed) return "";
    try {
        const parsed = new URL(trimmed);
        if (parsed.protocol === "https:" || parsed.protocol === "http:") {
            return parsed.href;
        }
        return "";
    } catch (err) {
        return "";
    }
}

function initProjectSystem() {
    const container = document.getElementById("project-container");
    if (!container) return;

    const builtIn = projectsData.map((p) => ({ ...p, isCustom: false }));
    const custom = getCustomProjects().map((p) => ({ ...p, isCustom: true }));
    const allProjects = [...builtIn, ...custom];

    const filtered = activeFilter === "all"
        ? allProjects
        : allProjects.filter((proj) => detectFilterGroup(proj) === activeFilter);

    container.textContent = "";

    if (filtered.length === 0) {
        const empty = document.createElement("p");
        empty.className = "projects-empty-state";
        empty.textContent = "Belum ada proyek pada kategori ini.";
        container.appendChild(empty);
        return;
    }

    filtered.forEach((proj) => {
        container.appendChild(createProjectCardElement(proj));
    });
}

function createProjectCardElement(project) {
    const card = document.createElement("article");
    card.className = "project-card";

    // Baris atas: kategori & keterangan sumber
    const topRow = document.createElement("div");
    topRow.className = "project-card-top";

    const categoryEl = document.createElement("span");
    categoryEl.className = "project-category";
    categoryEl.textContent = project.category || "SOFTWARE";
    topRow.appendChild(categoryEl);

    const originEl = document.createElement("span");
    originEl.className = "project-origin-badge";
    originEl.textContent = project.isCustom
        ? "Tersimpan lokal (browser)"
        : (project.originLabel || "Sumber proyek belum dirinci");
    topRow.appendChild(originEl);

    card.appendChild(topRow);

    // Judul proyek
    const titleEl = document.createElement("h3");
    titleEl.className = "project-title";
    titleEl.textContent = project.title;
    card.appendChild(titleEl);

    // Lapisan 1: Ringkasan yang ramah non-teknis (guru, recruiter, umum)
    const overviewLabel = document.createElement("p");
    overviewLabel.className = "project-overview-label";
    overviewLabel.textContent = "Ringkasan";
    card.appendChild(overviewLabel);

    const overviewEl = document.createElement("p");
    overviewEl.className = "project-overview";
    overviewEl.textContent = project.overview || project.description || "";
    card.appendChild(overviewEl);

    // Daftar fungsi utama
    if (Array.isArray(project.features) && project.features.length > 0) {
        const featureList = document.createElement("ul");
        featureList.className = "project-feature-list";
        project.features.forEach((feat) => {
            if (!feat) return;
            const li = document.createElement("li");
            li.textContent = feat;
            featureList.appendChild(li);
        });
        card.appendChild(featureList);
    }

    // Daftar teknologi monokrom
    if (Array.isArray(project.tags) && project.tags.length > 0) {
        const techLine = document.createElement("div");
        techLine.className = "project-tech-line";

        const techLabel = document.createElement("span");
        techLabel.className = "project-tech-label";
        techLabel.textContent = "Stack:";
        techLine.appendChild(techLabel);

        project.tags.forEach((tag) => {
            if (!tag) return;
            const item = document.createElement("span");
            item.className = "project-tech-item";
            item.textContent = tag;
            techLine.appendChild(item);
        });

        card.appendChild(techLine);
    }

    // Lapisan 2: Progressive Disclosure (<details>) untuk Engineer & Reviewer Teknis
    const hasTechDetails = Array.isArray(project.technicalDetails) && project.technicalDetails.length > 0;
    const hasDiagram = Array.isArray(project.architectureNodes) && project.architectureNodes.length === 3;
    const hasOriginalDesc = Boolean(project.description && project.overview && project.description !== project.overview);

    if (hasTechDetails || hasDiagram || hasOriginalDesc) {
        const details = document.createElement("details");
        details.className = "project-details";

        const summary = document.createElement("summary");
        summary.className = "project-details-summary";

        const summaryText = document.createElement("span");
        summaryText.textContent = "Detail Teknis & Alur Sistem";
        summary.appendChild(summaryText);

        const indicator = document.createElement("span");
        indicator.className = "details-toggle-indicator";
        indicator.textContent = "+ Buka";
        summary.appendChild(indicator);

        details.addEventListener("toggle", () => {
            indicator.textContent = details.open ? "− Tutup" : "+ Buka";
        });

        const body = document.createElement("div");
        body.className = "project-details-body";

        if (hasTechDetails) {
            const block = document.createElement("div");
            block.className = "tech-detail-block";

            const heading = document.createElement("h4");
            heading.textContent = "Pendekatan & Implementasi";
            block.appendChild(heading);

            const ul = document.createElement("ul");
            ul.className = "tech-detail-list";
            project.technicalDetails.forEach((point) => {
                const li = document.createElement("li");
                li.textContent = point;
                ul.appendChild(li);
            });
            block.appendChild(ul);
            body.appendChild(block);
        }

        if (hasDiagram) {
            const diagramBlock = document.createElement("div");
            diagramBlock.className = "tech-detail-block";

            const heading = document.createElement("h4");
            heading.textContent = "Alur Sistem (Sesuai Fitur Tercatat)";
            diagramBlock.appendChild(heading);

            const wrap = document.createElement("div");
            wrap.className = "arch-diagram-wrap";
            wrap.appendChild(
                buildArchitectureSvg(
                    project.title,
                    project.architectureNodes,
                    Boolean(project.bidirectionalSecondArrow)
                )
            );
            diagramBlock.appendChild(wrap);

            body.appendChild(diagramBlock);
        }

        if (hasOriginalDesc) {
            const sourceNote = document.createElement("p");
            sourceNote.className = "tech-source-note";
            sourceNote.textContent = `Catatan ringkasan asli repositori: "${project.description}"`;
            body.appendChild(sourceNote);
        }

        details.appendChild(summary);
        details.appendChild(body);
        card.appendChild(details);
    }

    // Footer: link repositori + tombol hapus khusus proyek lokal
    const footer = document.createElement("div");
    footer.className = "project-card-footer";

    const safeUrl = sanitizeExternalUrl(project.githubUrl);
    if (safeUrl) {
        const repoLink = document.createElement("a");
        repoLink.href = safeUrl;
        repoLink.target = "_blank";
        repoLink.rel = "noopener noreferrer";
        repoLink.className = "text-link";
        repoLink.textContent = "Lihat Repositori GitHub ↗";
        footer.appendChild(repoLink);
    }

    if (project.isCustom) {
        const removeBtn = document.createElement("button");
        removeBtn.type = "button";
        removeBtn.className = "btn-remove-local";
        removeBtn.textContent = "Hapus Proyek Lokal";
        removeBtn.setAttribute("aria-label", `Hapus proyek lokal ${project.title}`);
        removeBtn.addEventListener("click", () => {
            const remaining = getCustomProjects().filter((item) => item.id !== project.id);
            saveCustomProjects(remaining);
            initProjectSystem();
        });
        footer.appendChild(removeBtn);
    }

    card.appendChild(footer);
    return card;
}

/**
 * Membangun diagram alur SVG monokrom sederhana (3 komponen)
 * Menggunakan CSS variables agar adaptif pada Light Mode & Dark Mode.
 */
function buildArchitectureSvg(projectTitle, nodes, bidirectionalSecond) {
    const svg = document.createElementNS(SVG_NS, "svg");
    svg.setAttribute("viewBox", "0 0 680 96");
    svg.setAttribute("class", "arch-diagram-svg");
    svg.setAttribute("role", "img");

    const titleEl = document.createElementNS(SVG_NS, "title");
    titleEl.textContent = `Diagram alur sistem ${projectTitle}`;
    svg.appendChild(titleEl);

    const descEl = document.createElementNS(SVG_NS, "desc");
    descEl.textContent = nodes.map((n) => `${n.title} (${n.sub})`).join(" ke ");
    svg.appendChild(descEl);

    const positions = [
        { x: 6, center: 100 },
        { x: 246, center: 340 },
        { x: 486, center: 580 }
    ];

    nodes.forEach((node, idx) => {
        const pos = positions[idx];
        const rect = document.createElementNS(SVG_NS, "rect");
        rect.setAttribute("x", String(pos.x));
        rect.setAttribute("y", "16");
        rect.setAttribute("width", "188");
        rect.setAttribute("height", "64");
        rect.setAttribute("rx", "4");
        rect.setAttribute("class", node.accent ? "arch-node-box-accent" : "arch-node-box");
        svg.appendChild(rect);

        const label = document.createElementNS(SVG_NS, "text");
        label.setAttribute("x", String(pos.center));
        label.setAttribute("y", "44");
        label.setAttribute("text-anchor", "middle");
        label.setAttribute("class", "arch-node-title");
        label.textContent = node.title;
        svg.appendChild(label);

        const sub = document.createElementNS(SVG_NS, "text");
        sub.setAttribute("x", String(pos.center));
        sub.setAttribute("y", "62");
        sub.setAttribute("text-anchor", "middle");
        sub.setAttribute("class", "arch-node-sub");
        sub.textContent = node.sub;
        svg.appendChild(sub);
    });

    // Panah 1 -> 2 (searah)
    appendConnector(svg, 196, 244, 48, false);
    // Panah 2 -> 3 (searah atau dua arah untuk REST API)
    appendConnector(svg, 436, 484, 48, bidirectionalSecond);

    return svg;
}

function appendConnector(svg, x1, x2, y, bidirectional) {
    const line = document.createElementNS(SVG_NS, "line");
    line.setAttribute("x1", String(x1));
    line.setAttribute("y1", String(y));
    line.setAttribute("x2", String(x2));
    line.setAttribute("y2", String(y));
    line.setAttribute("class", "arch-connector");
    svg.appendChild(line);

    const headRight = document.createElementNS(SVG_NS, "polyline");
    headRight.setAttribute("points", `${x2 - 6},${y - 4} ${x2},${y} ${x2 - 6},${y + 4}`);
    headRight.setAttribute("class", "arch-connector");
    svg.appendChild(headRight);

    if (bidirectional) {
        const headLeft = document.createElementNS(SVG_NS, "polyline");
        headLeft.setAttribute("points", `${x1 + 6},${y - 4} ${x1},${y} ${x1 + 6},${y + 4}`);
        headLeft.setAttribute("class", "arch-connector");
        svg.appendChild(headLeft);
    }
}

/* --------------------------------------------------------------------------
   3. Accessible Modal Form (Focus Trap, Escape, Backdrop Close, Validation)
   -------------------------------------------------------------------------- */
function initModalEvents() {
    const btnAdd = document.getElementById("btn-add-project");
    const modal = document.getElementById("project-modal");
    const btnClose = document.getElementById("close-modal");
    const btnCancel = document.getElementById("btn-cancel");
    const form = document.getElementById("project-form");
    const urlInput = document.getElementById("p-link");

    if (!btnAdd || !modal || !form || !urlInput) return;

    let errorEl = document.getElementById("p-link-error");
    if (!errorEl && urlInput.parentElement) {
        errorEl = document.createElement("p");
        errorEl.id = "p-link-error";
        errorEl.className = "form-error";
        errorEl.setAttribute("aria-live", "polite");
        urlInput.parentElement.appendChild(errorEl);
    }

    const setUrlError = (message) => {
        if (errorEl) errorEl.textContent = message;
        if (message) {
            urlInput.setAttribute("aria-invalid", "true");
            urlInput.setAttribute("aria-describedby", "p-link-error");
        } else {
            urlInput.removeAttribute("aria-invalid");
            urlInput.removeAttribute("aria-describedby");
        }
    };

    const getFocusableElements = () => {
        return Array.from(
            modal.querySelectorAll(
                'a[href], button:not([disabled]), textarea:not([disabled]), input:not([disabled]), [tabindex]:not([tabindex="-1"])'
            )
        );
    };

    const handleKeydown = (e) => {
        if (modal.classList.contains("hidden")) return;

        if (e.key === "Escape") {
            e.preventDefault();
            closeModal();
            return;
        }

        if (e.key === "Tab") {
            const focusable = getFocusableElements();
            if (focusable.length === 0) return;

            const first = focusable[0];
            const last = focusable[focusable.length - 1];

            if (e.shiftKey && document.activeElement === first) {
                e.preventDefault();
                last.focus();
            } else if (!e.shiftKey && document.activeElement === last) {
                e.preventDefault();
                first.focus();
            }
        }
    };

    const openModal = () => {
        lastFocusedElement = document.activeElement;
        modal.classList.remove("hidden");
        document.body.classList.add("modal-open");
        setUrlError("");

        const firstInput = document.getElementById("p-title");
        if (firstInput) firstInput.focus();
        document.addEventListener("keydown", handleKeydown);
    };

    const closeModal = () => {
        modal.classList.add("hidden");
        document.body.classList.remove("modal-open");
        document.removeEventListener("keydown", handleKeydown);

        if (lastFocusedElement && typeof lastFocusedElement.focus === "function") {
            lastFocusedElement.focus();
        }
    };

    btnAdd.addEventListener("click", openModal);
    if (btnClose) btnClose.addEventListener("click", closeModal);
    if (btnCancel) btnCancel.addEventListener("click", closeModal);

    modal.addEventListener("click", (e) => {
        if (e.target === modal) {
            closeModal();
        }
    });

    urlInput.addEventListener("input", () => {
        if (urlInput.getAttribute("aria-invalid") === "true" && sanitizeExternalUrl(urlInput.value)) {
            setUrlError("");
        }
    });

    form.addEventListener("submit", (e) => {
        e.preventDefault();

        const title = (document.getElementById("p-title").value || "").trim();
        const category = (document.getElementById("p-category").value || "").trim();
        const description = (document.getElementById("p-desc").value || "").trim();
        const featuresRaw = (document.getElementById("p-features").value || "").trim();
        const tagsRaw = (document.getElementById("p-tags").value || "").trim();
        const rawUrl = (urlInput.value || "").trim();

        const safeUrl = sanitizeExternalUrl(rawUrl);
        if (!safeUrl) {
            setUrlError("Masukkan URL valid yang diawali https:// atau http://");
            urlInput.focus();
            return;
        }

        setUrlError("");

        const newProject = {
            id: "proj-" + Date.now(),
            title,
            category: category ? category.toUpperCase() : "SOFTWARE",
            description,
            features: featuresRaw ? featuresRaw.split(",").map((f) => f.trim()).filter(Boolean) : [],
            tags: tagsRaw ? tagsRaw.split(",").map((t) => t.trim()).filter(Boolean) : [],
            githubUrl: safeUrl
        };

        const existingCustom = getCustomProjects();
        existingCustom.push(newProject);
        saveCustomProjects(existingCustom);

        // Kembalikan ke filter 'all' jika kategori baru tidak cocok dengan filter aktif
        if (activeFilter !== "all" && detectFilterGroup(newProject) !== activeFilter) {
            activeFilter = "all";
            document.querySelectorAll(".filter-btn").forEach((btn) => {
                const isAll = btn.dataset.filter === "all";
                btn.classList.toggle("is-active", isAll);
                btn.setAttribute("aria-pressed", String(isAll));
            });
        }

        initProjectSystem();
        form.reset();
        closeModal();
    });
}

/* --------------------------------------------------------------------------
   4. Scroll Reveal (Safe for Long Sections & Reduced Motion)
   -------------------------------------------------------------------------- */
function initScrollReveal() {
    const reveals = document.querySelectorAll(".reveal");
    if (reveals.length === 0) return;

    const prefersReduced = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced || typeof IntersectionObserver !== "function") {
        reveals.forEach((el) => el.classList.add("active"));
        return;
    }

    const observer = new IntersectionObserver(
        (entries) => {
            entries.forEach((entry) => {
                if (entry.isIntersecting) {
                    entry.target.classList.add("active");
                    observer.unobserve(entry.target);
                }
            });
        },
        {
            threshold: 0.01,
            rootMargin: "0px 0px -16px 0px"
        }
    );

    reveals.forEach((el) => observer.observe(el));
}

/* --------------------------------------------------------------------------
   5. ScrollSpy for Top Navigation & Sidebar Table of Contents
   -------------------------------------------------------------------------- */
function initScrollSpy() {
    const sections = Array.from(document.querySelectorAll("main .doc-section[id]"));
    const navLinks = document.querySelectorAll('.top-nav a[href^="#"], .sidebar-toc a[href^="#"]');

    if (sections.length === 0 || navLinks.length === 0 || typeof IntersectionObserver !== "function") {
        return;
    }

    const setActiveLink = (id) => {
        navLinks.forEach((link) => {
            const isMatch = link.getAttribute("href") === `#${id}`;
            link.classList.toggle("is-active", isMatch);
            if (isMatch) {
                link.setAttribute("aria-current", "location");
            } else {
                link.removeAttribute("aria-current");
            }
        });
    };

    const observer = new IntersectionObserver(
        (entries) => {
            const visible = entries
                .filter((entry) => entry.isIntersecting)
                .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);

            if (visible.length > 0 && visible[0].target.id) {
                setActiveLink(visible[0].target.id);
            }
        },
        {
            rootMargin: "-18% 0px -65% 0px",
            threshold: 0
        }
    );

    sections.forEach((sec) => observer.observe(sec));

    // Pastikan section paling bawah (#contact) dan paling atas (#about) tetap terdeteksi
    window.addEventListener("scroll", () => {
        const scrollBottom = window.scrollY + window.innerHeight;
        const docHeight = document.documentElement.scrollHeight;
        if (scrollBottom >= docHeight - 16) {
            setActiveLink(sections[sections.length - 1].id);
        } else if (window.scrollY < 160) {
            setActiveLink(sections[0].id);
        }
    }, { passive: true });
}