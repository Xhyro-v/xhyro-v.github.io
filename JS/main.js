/**
 * DATA PROJECTS TEMPLATE
 * Untuk menambah project secara manual tanpa form Modal, 
 * Anda cukup menambah objek baru di dalam array `projectsData` di bawah ini.
 */
const projectsData = [
    {
        id: "proj-1",
        title: "Desa Kita",
        category: "WEB APPLICATION / FASTAPI",
        description: "A Simple citizen reporting web application built using FastAPI for seamless civic communication.",
        features: [
            "Authentikasi (login/registrasi)",
            "Role Management (Admin/User)",
            "Pengumuman publik & Multi Dashboard",
            "Report System, management and status tracking"
        ],
        tags: ["FastAPI", "Python", "SQLite", "HTML/CSS"],
        githubUrl: "https://github.com/Xhyro-v/Desa-Kita.git"
    },
    {
        id: "proj-2",
        title: "Mini Market Insight",
        category: "CLI UTILITY / FINANCE",
        description: "CLI based application tracking market application built with Python for real-time analysis.",
        features: [
            "Auth JWT integration",
            "Personalized Watchlist system",
            "Real-time Crypto market price tracking",
            "Decision support based on user buy averages"
        ],
        tags: ["Python", "CLI", "JWT", "Rest API"],
        githubUrl: "https://github.com/Xhyro-v/Mini-Market-Insight"
    },
    {
        id: "proj-3",
        title: "Mini School System",
        category: "CLI SYSTEM / EDUCATION",
        description: "CLI based application providing mini school system management and grading logic.",
        features: [
            "Add student details (Nama, Umur, Gender, NISN, Kelas)",
            "Grade assignment system using NISN as unique Identifier",
            "Automated student GPA/average calculation"
        ],
        tags: ["Python", "CLI", "Data Logic"],
        githubUrl: "https://github.com/Xhyro-v/School-System-cli"
    }
];

// Inisialisasi awal saat DOM dimuat
document.addEventListener("DOMContentLoaded", () => {
    initProjectSystem();
    initScrollReveal();
    initModalEvents();
});

/**
 * Meringkas & me-render card project
 */
function initProjectSystem() {
    const container = document.getElementById("project-container");
    if (!container) return;

    // Cek jika ada project tambahan tersimpan di localStorage
    const savedProjects = localStorage.getItem("custom_projects");
    let allProjects = [...projectsData];

    if (savedProjects) {
        try {
            const parsed = JSON.parse(savedProjects);
            allProjects = [...allProjects, ...parsed];
        } catch (e) {
            console.error("Gagal membaca project tambahan", e);
        }
    }

    container.innerHTML = "";
    allProjects.forEach((proj) => {
        container.appendChild(createProjectCardElement(proj));
    });
}

/**
 * Template Builder Card Project Monokrom
 */
function createProjectCardElement(project) {
    const card = document.createElement("article");
    card.className = "project-card";

    const featuresHtml = project.features && project.features.length > 0
        ? `<ul class="project-feature-list">
            ${project.features.map(f => `<li>${f}</li>`).join('')}
           </ul>`
        : "";

    const tagsHtml = project.tags && project.tags.length > 0
        ? `<div class="project-tags">
            ${project.tags.map(t => `<span class="tag">${t}</span>`).join('')}
           </div>`
        : "";

    card.innerHTML = `
        <div class="project-card-header">
            <span class="project-type">[ ${project.category || 'SOFTWARE'} ]</span>
        </div>
        <h3 class="project-card-title">${project.title}</h3>
        <p class="project-card-desc">${project.description}</p>
        ${featuresHtml}
        ${tagsHtml}
        <a href="${project.githubUrl}" target="_blank" rel="noopener noreferrer" class="btn-link">
            View Repository &rarr;
        </a>
    `;

    return card;
}

/**
 * Event Listener untuk Modal Form Project Baru
 */
function initModalEvents() {
    const btnAdd = document.getElementById("btn-add-project");
    const modal = document.getElementById("project-modal");
    const btnClose = document.getElementById("close-modal");
    const btnCancel = document.getElementById("btn-cancel");
    const form = document.getElementById("project-form");

    if (!btnAdd || !modal) return;

    const openModal = () => modal.classList.remove("hidden");
    const closeModal = () => modal.classList.add("hidden");

    btnAdd.addEventListener("click", openModal);
    btnClose.addEventListener("click", closeModal);
    btnCancel.addEventListener("click", closeModal);

    form.addEventListener("submit", (e) => {
        e.preventDefault();

        const title = document.getElementById("p-title").value;
        const category = document.getElementById("p-category").value;
        const description = document.getElementById("p-desc").value;
        const featuresRaw = document.getElementById("p-features").value;
        const tagsRaw = document.getElementById("p-tags").value;
        const githubUrl = document.getElementById("p-link").value;

        const newProject = {
            id: "proj-" + Date.now(),
            title,
            category: category.toUpperCase(),
            description,
            features: featuresRaw ? featuresRaw.split(",").map(f => f.trim()) : [],
            tags: tagsRaw ? tagsRaw.split(",").map(t => t.trim()) : [],
            githubUrl
        };

        // Simpan ke LocalStorage
        const existingCustom = JSON.parse(localStorage.getItem("custom_projects") || "[]");
        existingCustom.push(newProject);
        localStorage.setItem("custom_projects", JSON.stringify(existingCustom));

        // Re-render UI & tutup modal
        initProjectSystem();
        form.reset();
        closeModal();
    });
}

/**
 * Observer Scroll Reveal Animation
 */
function initScrollReveal() {
    const reveals = document.querySelectorAll(".reveal");

    const observer = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
            if (entry.isIntersecting) {
                entry.target.classList.add("active");
            }
        });
    }, {
        threshold: 0.15
    });

    reveals.forEach((el) => observer.observe(el));
}