const repo = "DevAppAndGameStudio/devappandgamestudio.github.io";
const endpoint = "https://api.github.com/repos/" + repo + "/contents/uygulama/index.json";
const authForm = document.getElementById("auth-form");
const tokenField = document.getElementById("token");
const disconnect = document.getElementById("disconnect");
const layout = document.getElementById("admin-layout");
const form = document.getElementById("project-form");
const linkFields = document.getElementById("link-fields");
const list = document.getElementById("admin-list");
const refreshButton = document.getElementById("refresh-projects");
const cancelButton = document.getElementById("cancel-edit");
let token = "";
let projects = [];
let fileSha = "";
let editingId = null;
let busy = false;

function status(id, message, error = false) {
    const node = document.getElementById(id);
    node.textContent = message;
    node.classList.toggle("error", error);
}

function setBusy(value) {
    busy = value;
    document.querySelectorAll("button, input, select, textarea").forEach(control => { control.disabled = value; });
}

async function github(method, data) {
    const response = await fetch(endpoint, {
        method,
        headers: {
            Authorization: "Bearer " + token,
            Accept: "application/vnd.github+json",
            "X-GitHub-Api-Version": "2022-11-28",
            ...(data ? { "Content-Type": "application/json" } : {})
        },
        ...(data ? { body: JSON.stringify(data) } : {}),
        cache: "no-store"
    });
    if (!response.ok) {
        if (response.status === 409) throw new Error("Dosya başka bir işlem tarafından güncellendi. Listeyi yenileyip değişiklikleri kontrol edin.");
        if (response.status === 401 || response.status === 403 || response.status === 404) throw new Error("GitHub bağlantısı başarısız. Anahtarı, depo erişimini ve Contents yazma iznini kontrol edin.");
        throw new Error("GitHub isteği başarısız (" + response.status + ").");
    }
    return response.json();
}

function encodeContent(data) {
    const bytes = new TextEncoder().encode(JSON.stringify(data, null, 2) + "\n");
    let binary = "";
    for (let offset = 0; offset < bytes.length; offset += 8192) {
        binary += String.fromCharCode(...bytes.subarray(offset, offset + 8192));
    }
    return btoa(binary);
}

async function refresh() {
    const file = await github("GET");
    const decoded = new TextDecoder().decode(Uint8Array.from(atob(file.content), character => character.charCodeAt(0)));
    const parsed = JSON.parse(decoded);
    if (!Array.isArray(parsed) || parsed.some(item => !ProjectStore.normalize(item))) {
        throw new Error("Proje dosyasında geçersiz bir kayıt var. GitHub üzerinden kontrol edin.");
    }
    if (new Set(parsed.map(item => item.id)).size !== parsed.length) {
        throw new Error("Proje dosyasında yinelenen kimlikler var.");
    }
    projects = parsed;
    fileSha = file.sha;
    renderList();
}

async function commit(updated, message) {
    const result = await github("PUT", {
        message,
        content: encodeContent(updated),
        sha: fileSha
    });
    projects = updated;
    fileSha = result.content.sha;
    renderList();
}

function addLink(label = "", url = "") {
    const row = ProjectStore.element("div", "link-row");
    const labelInput = document.createElement("input");
    labelInput.placeholder = "Google Play";
    labelInput.setAttribute("aria-label", "Bağlantı adı");
    labelInput.value = label;
    const urlInput = document.createElement("input");
    urlInput.placeholder = "https://…";
    urlInput.setAttribute("aria-label", "Bağlantı adresi");
    urlInput.value = url;
    const remove = ProjectStore.element("button", "small-button danger", "×");
    remove.type = "button";
    remove.setAttribute("aria-label", "Bağlantıyı kaldır");
    remove.addEventListener("click", () => row.remove());
    row.append(labelInput, urlInput, remove);
    linkFields.append(row);
}

function clearForm() {
    editingId = null;
    form.reset();
    linkFields.replaceChildren();
    document.getElementById("editor-heading").textContent = "Yeni proje ekle";
    cancelButton.hidden = true;
    addLink();
}

function editProject(project) {
    editingId = project.id;
    form.elements.title.value = project.title;
    form.elements.category.value = project.category;
    form.elements.description.value = project.description || "";
    form.elements.details.value = project.details || "";
    form.elements.image.value = project.image || "";
    form.elements.page.value = project.page || "";
    form.elements.tags.value = (project.tags || []).join(", ");
    linkFields.replaceChildren();
    (project.links || []).forEach(link => addLink(link.label, link.url));
    if (!linkFields.children.length) addLink();
    document.getElementById("editor-heading").textContent = "Projeyi düzenle";
    cancelButton.hidden = false;
    status("project-status", "");
    form.elements.title.focus();
}

function renderList() {
    list.replaceChildren();
    if (!projects.length) {
        list.append(ProjectStore.element("p", "muted", "Henüz proje eklenmedi."));
        return;
    }
    for (const project of projects) {
        const row = ProjectStore.element("div", "admin-record");
        const info = ProjectStore.element("div");
        info.append(ProjectStore.element("strong", "", project.title), ProjectStore.element("small", "", ProjectStore.categories[project.category]));
        const actions = ProjectStore.element("div", "admin-record-actions");
        const edit = ProjectStore.element("button", "small-button", "Düzenle");
        const remove = ProjectStore.element("button", "small-button danger", "Sil");
        edit.type = remove.type = "button";
        edit.disabled = remove.disabled = busy;
        edit.addEventListener("click", () => editProject(project));
        remove.addEventListener("click", async () => {
            if (busy || !confirm('"' + project.title + '" projesini silmek istiyor musun?')) return;
            setBusy(true);
            try {
                await commit(projects.filter(item => item.id !== project.id), "Projeyi kaldır: " + project.title);
                if (editingId === project.id) clearForm();
                status("list-status", "Proje kaldırıldı. GitHub Pages kısa süre içinde güncellenecek.");
            } catch (error) {
                status("list-status", error.message, true);
            } finally {
                setBusy(false);
            }
        });
        actions.append(edit, remove);
        row.append(info, actions);
        list.append(row);
    }
}

authForm.addEventListener("submit", async event => {
    event.preventDefault();
    if (busy) return;
    token = tokenField.value.trim();
    tokenField.value = "";
    setBusy(true);
    status("auth-status", "GitHub bağlantısı kuruluyor...");
    try {
        await refresh();
        layout.hidden = false;
        authForm.hidden = true;
        disconnect.hidden = false;
        status("auth-status", "GitHub deposuna bağlanıldı.");
    } catch (error) {
        token = "";
        status("auth-status", error.message, true);
    } finally {
        setBusy(false);
    }
});

disconnect.addEventListener("click", () => {
    token = "";
    projects = [];
    fileSha = "";
    layout.hidden = true;
    authForm.hidden = false;
    disconnect.hidden = true;
    list.replaceChildren();
    clearForm();
    status("auth-status", "Bağlantı kesildi.");
    status("project-status", "");
    status("list-status", "");
});

refreshButton.addEventListener("click", async () => {
    setBusy(true);
    try {
        await refresh();
        status("list-status", "Liste güncellendi.");
    } catch (error) {
        status("list-status", error.message, true);
    } finally {
        setBusy(false);
    }
});

document.getElementById("add-link").addEventListener("click", () => addLink());
cancelButton.addEventListener("click", () => {
    clearForm();
    status("project-status", "");
});

form.addEventListener("submit", async event => {
    event.preventDefault();
    if (busy || !token) return;
    const links = [];
    for (const row of linkFields.children) {
        const [labelInput, urlInput] = row.querySelectorAll("input");
        const label = labelInput.value.trim();
        const url = urlInput.value.trim();
        if (!label && !url) continue;
        if (!label || !/^https?:\/\//i.test(url) || !ProjectStore.safeUrl(url)) {
            status("project-status", "Her bağlantı için bir ad ve geçerli HTTP(S) adresi girin.", true);
            return;
        }
        links.push({ label, url });
    }
    const image = form.elements.image.value.trim();
    const page = form.elements.page.value.trim();
    const title = form.elements.title.value.trim();
    const description = form.elements.description.value.trim();
    if (!title || !description || (image && !ProjectStore.safeUrl(image)) || (page && !ProjectStore.safeUrl(page))) {
        status("project-status", "Proje adı, açıklaması ve varsa geçerli görsel ve tanıtım sayfası adreslerini girin.", true);
        return;
    }
    const existing = projects.find(project => project.id === editingId);
    if (editingId && !existing) {
        status("project-status", "Düzenlenen proje artık mevcut değil. Vazgeçip yeni kayıt oluşturun.", true);
        return;
    }
    const item = {
        ...(existing || {}),
        id: editingId || crypto.randomUUID(),
        title,
        category: form.elements.category.value,
        description,
        details: form.elements.details.value.trim(),
        image,
        page,
        tags: form.elements.tags.value.split(",").map(tag => tag.trim()).filter(Boolean),
        links
    };
    const updated = editingId ? projects.map(project => project.id === editingId ? item : project) : [item, ...projects];
    setBusy(true);
    status("project-status", "GitHub'a kaydediliyor...");
    try {
        await commit(updated, (editingId ? "Projeyi düzenle: " : "Proje ekle: ") + item.title);
        clearForm();
        status("project-status", "Proje kaydedildi. GitHub Pages kısa süre içinde güncellenecek.");
    } catch (error) {
        status("project-status", error.message, true);
    } finally {
        setBusy(false);
    }
});

clearForm();
