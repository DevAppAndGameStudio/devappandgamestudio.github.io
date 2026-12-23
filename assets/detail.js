const detail = document.getElementById("detail");
const projectId = new URLSearchParams(location.search).get("id");

function showMessage(title, description) {
    detail.replaceChildren(
        ProjectStore.element("h1", "subpage-title", title),
        ProjectStore.element("p", "muted", description)
    );
}

ProjectStore.load("index.json").then(projects => {
    const project = projects.find(item => item.id === projectId);
    if (!project) {
        showMessage("Proje bulunamadı.", "Portföy sayfasından diğer projelerime göz atabilirsiniz.");
        return;
    }
    document.title = project.title + " — Fatih Bilgin";
    const header = ProjectStore.element("div", "detail-heading");
    header.append(
        ProjectStore.element("p", "eyebrow", ProjectStore.categories[project.category]),
        ProjectStore.element("h1", "subpage-title", project.title),
        ProjectStore.element("p", "detail-description", project.description),
        ProjectStore.tags(project.tags)
    );
    const links = ProjectStore.element("div", "hero-actions");
    for (const item of project.links) {
        const url = ProjectStore.safeUrl(item.url, new URL("../", document.baseURI));
        if (!url) continue;
        const link = ProjectStore.element("a", "button button-primary", item.label + " ↗");
        link.href = url;
        link.target = "_blank";
        link.rel = "noopener noreferrer";
        links.append(link);
    }
    header.append(links);
    detail.replaceChildren(header, ProjectStore.image(project, new URL("../", document.baseURI)));
    if (project.details) detail.append(ProjectStore.element("p", "detail-copy", project.details));
}).catch(() => showMessage("Proje yüklenemedi.", "Lütfen daha sonra tekrar deneyin."));
