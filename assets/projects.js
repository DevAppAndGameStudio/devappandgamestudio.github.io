const ProjectStore = (() => {
    const categories = { oyun: "Oyun", uygulama: "Uygulama", web: "Web", yazilim: "Yazılım" };
    const placeholders = { oyun: "✦", uygulama: "⌘", web: "▦", yazilim: "&lt;/&gt;" };

    function safeUrl(value, base = document.baseURI) {
        if (typeof value !== "string" || !value.trim()) return null;
        try {
            const url = new URL(value, base);
            return ["https:", "http:"].includes(url.protocol) ? url.href : null;
        } catch {
            return null;
        }
    }

    function normalize(project) {
        if (!project || typeof project !== "object" || typeof project.id !== "string" || !project.id.trim() ||
            typeof project.title !== "string" || !project.title.trim() || !Object.hasOwn(categories, project.category)) return null;
        return {
            id: project.id,
            title: project.title,
            category: project.category,
            description: typeof project.description === "string" ? project.description : "",
            details: typeof project.details === "string" ? project.details : "",
            image: typeof project.image === "string" ? project.image : "",
            page: typeof project.page === "string" ? project.page : "",
            tags: Array.isArray(project.tags) ? project.tags.filter(tag => typeof tag === "string" && tag.trim()) : [],
            links: Array.isArray(project.links) ? project.links.filter(link => link && typeof link.label === "string" && typeof link.url === "string" && safeUrl(link.url)) : []
        };
    }

    async function load(path) {
        const response = await fetch(path, { cache: "no-cache" });
        if (!response.ok) throw new Error("Proje listesi alınamadı.");
        const data = await response.json();
        if (!Array.isArray(data)) throw new Error("Proje dosyası geçersiz.");
        return data.map(normalize).filter(Boolean);
    }

    function element(tag, className, value) {
        const node = document.createElement(tag);
        if (className) node.className = className;
        if (value !== undefined) node.textContent = value;
        return node;
    }

    function image(project, base) {
        const fallback = element("div", "project-image");
        fallback.innerHTML = placeholders[project.category];
        fallback.setAttribute("aria-hidden", "true");
        const source = safeUrl(project.image, base);
        if (!source) return fallback;
        const picture = element("img", "project-image");
        picture.src = source;
        picture.alt = project.title;
        picture.loading = "lazy";
        picture.addEventListener("error", () => picture.replaceWith(fallback), { once: true });
        return picture;
    }

    function tags(values) {
        const row = element("div", "project-tags");
        for (const value of values) row.append(element("span", "tag", value));
        return row;
    }

    return { categories, normalize, load, element, image, tags, safeUrl };
})();
