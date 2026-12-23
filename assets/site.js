const menuButton = document.querySelector(".menu-button");
const navigation = document.querySelector(".navigation");

function closeMenu() {
    navigation.classList.remove("open");
    menuButton.setAttribute("aria-expanded", "false");
    menuButton.setAttribute("aria-label", "Menüyü aç");
}

menuButton.addEventListener("click", () => {
    const isOpen = navigation.classList.toggle("open");
    menuButton.setAttribute("aria-expanded", String(isOpen));
    menuButton.setAttribute("aria-label", isOpen ? "Menüyü kapat" : "Menüyü aç");
});
navigation.addEventListener("click", event => {
    if (event.target.closest("a")) closeMenu();
});
document.addEventListener("keydown", event => {
    if (event.key === "Escape" && navigation.classList.contains("open")) {
        closeMenu();
        menuButton.focus();
    }
});
document.getElementById("year").textContent = new Date().getFullYear();

if (!matchMedia("(prefers-reduced-motion: reduce)").matches && "IntersectionObserver" in window) {
    document.body.classList.add("motion-ready");
    const observer = new IntersectionObserver(entries => {
        for (const entry of entries) {
            if (entry.isIntersecting) {
                entry.target.classList.add("visible");
                observer.unobserve(entry.target);
            }
        }
    }, { threshold: 0.1 });
    document.querySelectorAll(".reveal").forEach(section => observer.observe(section));
}

const list = document.getElementById("project-list");
const filters = document.querySelectorAll(".filter");
let projects = [];
let activeCategory = "all";
let loadState = "loading";

function emptyState(title, caption) {
    const state = ProjectStore.element("div", "empty-state");
    state.append(ProjectStore.element("span", "empty-icon", "⌘"), ProjectStore.element("h3", "", title));
    if (caption) state.append(ProjectStore.element("p", "", caption));
    list.replaceChildren(state);
}

function renderProjects() {
    if (loadState === "loading") return;
    if (loadState === "error") {
        emptyState("Projeler şu anda görüntülenemiyor.", "Bir süre sonra tekrar deneyebilirsiniz.");
        return;
    }
    const matching = activeCategory === "all" ? projects : projects.filter(project => project.category === activeCategory);
    if (!matching.length) {
        emptyState(projects.length ? "Bu kategoride henüz proje yok." : "Yeni projeler yakında.", "Geliştirdiğim çalışmaları paylaştıkça burada bulabilirsiniz.");
        return;
    }
    const fragment = document.createDocumentFragment();
    for (const project of matching) {
        const card = ProjectStore.element("article", "project-card");
        const body = ProjectStore.element("div", "project-body");
        const link = ProjectStore.element("a", "project-link", "Projeyi incele ↗");
        link.href = ProjectStore.safeUrl(project.page) || "uygulama/?id=" + encodeURIComponent(project.id);
        link.setAttribute("aria-label", project.title + " projesini incele");
        body.append(
            ProjectStore.element("span", "project-category", ProjectStore.categories[project.category]),
            ProjectStore.element("h3", "", project.title),
            ProjectStore.element("p", "", project.description),
            ProjectStore.tags(project.tags),
            link
        );
        card.append(ProjectStore.image(project, document.baseURI), body);
        fragment.append(card);
    }
    list.replaceChildren(fragment);
}

filters.forEach(button => {
    button.addEventListener("click", () => {
        activeCategory = button.dataset.category;
        filters.forEach(filter => {
            const active = button === filter;
            filter.classList.toggle("active", active);
            filter.setAttribute("aria-pressed", String(active));
        });
        renderProjects();
    });
});

ProjectStore.load("uygulama/index.json").then(data => {
    projects = data;
    loadState = "ready";
    renderProjects();
}).catch(() => {
    loadState = "error";
    renderProjects();
});
