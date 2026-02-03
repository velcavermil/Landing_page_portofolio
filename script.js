/* =====================================================
   SCROLL REVEAL ANIMATION
===================================================== */
const revealElements = document.querySelectorAll('.reveal');

const scrollReveal = () => {
    revealElements.forEach(el => {
        const elementTop = el.getBoundingClientRect().top;
        const windowHeight = window.innerHeight;

        if (elementTop < windowHeight - 100) {
            el.classList.add('active');
        }
    });
};

// Trigger saat load pertama kali (khusus hero)
window.addEventListener('load', () => {
    setTimeout(() => {
        document.querySelectorAll('.hero .reveal')
            .forEach(el => el.classList.add('active'));
    }, 200);

    scrollReveal(); // pastikan elemen lain ikut dicek
});

// Trigger saat scroll
window.addEventListener('scroll', scrollReveal);


/* =====================================================
   SMOOTH SCROLL NAVIGATION
===================================================== */
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        const target = document.querySelector(this.getAttribute('href'));
        if (!target) return;

        e.preventDefault();
        target.scrollIntoView({ behavior: 'smooth' });
    });
});


/* =====================================================
   PROJECT MODAL PREVIEW
===================================================== */

// Database sederhana konten project
const projectData = {
    game1: {
        title: "3D Action Game Prototype",
        image: "https://via.placeholder.com/800x450/1a1a1a/00d4ff?text=High+Res+Gameplay",
        desc: "Ini adalah prototype game yang fokus pada gameplay feel. Fitur utama meliputi sistem combo attack, dodge mechanics, dan optimasi AI menggunakan Behavior Trees.",
        stack: "Unity, C#, Blender",
        link: "https://itch.io/yourgame"
    },
    asset1: {
        title: "Military Vehicle 3D Asset",
        image: "https://via.placeholder.com/800x450/1a1a1a/00d4ff?text=High+Res+Render",
        desc: "Model kendaraan tempur dengan detail tinggi namun tetap memiliki polycount rendah (game-ready). Dibuat dengan workflow PBR Metallic-Roughness.",
        stack: "Blender, Substance Painter",
        link: "https://artstation.com/yourprofile"
    }
};

// Buka modal
function openPreview(projectId) {
    const data = projectData[projectId];
    if (!data) return;

    const modal = document.getElementById('portfolioModal');
    const body = document.getElementById('modalBody');

    body.innerHTML = `
        <img src="${data.image}" class="modal-detail-img" alt="${data.title}">
        <div class="modal-detail-info">
            <h2>${data.title}</h2>
            <p>${data.desc}</p>
            <p><strong>Tech Stack:</strong> ${data.stack}</p>
            <div class="modal-links">
                <a href="${data.link}" target="_blank" class="btn primary">
                    Lihat Project Live
                </a>
            </div>
        </div>
    `;

    modal.style.display = "block";
    document.body.style.overflow = "hidden"; // lock scroll
}

// Tutup modal
function closePreview() {
    const modal = document.getElementById('portfolioModal');
    modal.style.display = "none";
    document.body.style.overflow = "auto";
}

// Tutup modal jika klik area luar konten
window.addEventListener('click', (event) => {
    const modal = document.getElementById('portfolioModal');
    if (event.target === modal) {
        closePreview();
    }
});
