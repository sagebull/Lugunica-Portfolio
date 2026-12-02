const API_BASE = "https://portfolio-api-three-black.vercel.app/api/v1";
const ITSON_ID = "269832";
const PROJECTS_ENDPOINT = `${API_BASE}/publicProjects/${encodeURIComponent(ITSON_ID)}`;

const grid = document.getElementById("project-grid");
const statusMessage = document.getElementById("project-status");
const countLabel = document.getElementById("project-count");
const emptyState = document.getElementById("empty-state");
const emptyTitle = document.getElementById("empty-title");
const emptyCopy = document.getElementById("empty-copy");
const retryButton = document.getElementById("retry-button");
const searchInput = document.getElementById("project-search");

let projects = [];
let revealObserver;

function isHttpUrl(value) {
  if (typeof value !== "string" || !value.trim()) return false;
  try {
    return ["http:", "https:"].includes(new URL(value, window.location.href).protocol);
  } catch {
    return false;
  }
}

function createTextElement(tagName, className, text) {
  const element = document.createElement(tagName);
  element.className = className;
  element.textContent = text;
  return element;
}

function createProjectCard(project, index) {
  const item = document.createElement("li");
  item.className = "project-card reveal";

  const cover = document.createElement("div");
  cover.className = "project-cover";
  cover.setAttribute("aria-hidden", "true");
  cover.append(createTextElement("span", "cover-index", `PROJECT / ${String(index + 1).padStart(2, "0")}`));
  cover.append(createTextElement("span", "cover-symbol", project.title?.trim().charAt(0).toUpperCase() || "✳"));

  const previewImage = Array.isArray(project.images)
    ? project.images.find(isHttpUrl)
    : null;
  if (previewImage) {
    const image = document.createElement("img");
    image.className = "project-image";
    image.src = previewImage;
    image.alt = "";
    image.loading = "lazy";
    image.decoding = "async";
    image.addEventListener("error", () => image.remove(), { once: true });
    cover.append(image);
  }

  const body = document.createElement("div");
  body.className = "project-card-body";

  const overline = document.createElement("div");
  overline.className = "project-overline";
  overline.append(createTextElement("span", "", "PROYECTO PUBLICO"));
  overline.append(createTextElement("span", "", String(project.technologies?.length || 0).padStart(2, "0")));

  body.append(overline);
  body.append(createTextElement("h3", "", project.title || "Proyecto sin titulo"));
  body.append(createTextElement("p", "project-description", project.description || "Sin descripcion."));

  const technologyList = document.createElement("div");
  technologyList.className = "technology-list";
  for (const technology of Array.isArray(project.technologies) ? project.technologies : []) {
    if (typeof technology === "string" && technology.trim()) {
      technologyList.append(createTextElement("span", "technology-badge", technology.trim()));
    }
  }
  body.append(technologyList);

  const footer = document.createElement("div");
  footer.className = "project-card-footer";
  const repositoryLink = document.createElement("a");
  repositoryLink.className = "project-link";
  repositoryLink.textContent = isHttpUrl(project.repository) ? "Ver proyecto" : "En exploracion";
  if (isHttpUrl(project.repository)) {
    repositoryLink.href = project.repository;
    repositoryLink.target = "_blank";
    repositoryLink.rel = "noopener noreferrer";
    const arrow = document.createElement("span");
    arrow.setAttribute("aria-hidden", "true");
    arrow.textContent = "↗";
    repositoryLink.append(arrow);
  } else {
    repositoryLink.setAttribute("aria-disabled", "true");
  }
  footer.append(repositoryLink);
  footer.append(createTextElement("span", "project-card-number", `#${String(index + 1).padStart(2, "0")}`));
  body.append(footer);

  item.append(cover, body);
  return item;
}

function filteredProjects() {
  const query = searchInput.value.trim().toLocaleLowerCase();
  if (!query) return projects;

  return projects.filter((project) => {
    const searchableText = [
      project.title,
      project.description,
      ...(Array.isArray(project.technologies) ? project.technologies : [])
    ].filter((value) => typeof value === "string").join(" ").toLocaleLowerCase();

    return searchableText.includes(query);
  });
}

function renderProjects() {
  const visibleProjects = filteredProjects();
  const fragment = document.createDocumentFragment();
  visibleProjects.forEach((project, index) => {
    const card = createProjectCard(project, index);
    if (!revealObserver) card.classList.add("is-visible");
    fragment.append(card);
  });
  grid.replaceChildren(fragment);
  grid.setAttribute("aria-busy", "false");
  countLabel.textContent = `${String(visibleProjects.length).padStart(2, "0")} / ${String(projects.length).padStart(2, "0")}`;

  if (visibleProjects.length) {
    emptyState.hidden = true;
    statusMessage.textContent = visibleProjects.length === 1
      ? "1 proyecto disponible"
      : `${visibleProjects.length} proyectos disponibles`;
    grid.querySelectorAll(".reveal").forEach((card) => revealObserver?.observe(card));
    return;
  }

  emptyState.hidden = false;
  if (projects.length && searchInput.value.trim()) {
    emptyTitle.textContent = "No hay coincidencias";
    emptyCopy.textContent = "Prueba con otro titulo, descripcion o tecnologia.";
    statusMessage.textContent = "No se encontraron proyectos con ese filtro.";
  } else {
    emptyTitle.textContent = "Aun no hay proyectos publicados";
    emptyCopy.textContent = "Los proyectos publicos agregados desde el backoffice apareceran aqui.";
    statusMessage.textContent = "Todavia no hay proyectos publicos para mostrar.";
  }
}

function setLoading() {
  grid.setAttribute("aria-busy", "true");
  countLabel.textContent = "";
  statusMessage.textContent = "Cargando proyectos publicos...";
  emptyState.hidden = true;
  const placeholders = Array.from({ length: 3 }, () => {
    const card = document.createElement("li");
    card.className = "project-card skeleton-card";
    card.setAttribute("aria-hidden", "true");
    const cover = document.createElement("div");
    cover.className = "skeleton-block skeleton-cover";
    const lines = document.createElement("div");
    lines.className = "skeleton-lines";
    for (let index = 0; index < 3; index += 1) {
      const line = document.createElement("span");
      line.className = "skeleton-block";
      lines.append(line);
    }
    card.append(cover, lines);
    return card;
  });
  grid.replaceChildren(...placeholders);
}

function showLoadError(error) {
  grid.replaceChildren();
  grid.setAttribute("aria-busy", "false");
  countLabel.textContent = "";
  emptyState.hidden = false;
  emptyTitle.textContent = error.status === 404 ? "No encontramos este perfil" : "No se pudieron cargar los proyectos";
  emptyCopy.textContent = error.status === 404
    ? `La API no tiene un perfil con el ID ITSON ${ITSON_ID}. Confirma que sea el mismo ID registrado en el backoffice.`
    : error.message || "Revisa tu conexion e intenta de nuevo.";
  statusMessage.textContent = "Ocurrio un problema al consultar el portafolio.";
  retryButton.hidden = false;
}

async function loadProjects() {
  retryButton.hidden = true;
  setLoading();

  try {
    const response = await fetch(PROJECTS_ENDPOINT, {
      headers: { Accept: "application/json" }
    });
    const responseText = await response.text();
    let data;
    try {
      data = responseText ? JSON.parse(responseText) : null;
    } catch {
      throw new Error("La API devolvio una respuesta que no es JSON valido.");
    }

    if (!response.ok) {
      const error = new Error(data?.message || `La solicitud fallo (${response.status}).`);
      error.status = response.status;
      throw error;
    }
    if (!Array.isArray(data)) {
      throw new Error("La respuesta de proyectos no tiene el formato esperado.");
    }

    projects = data;
    renderProjects();
  } catch (error) {
    if (error.name === "TypeError") {
      showLoadError(new Error("No fue posible conectar con la API. Comprueba tu conexion e intenta de nuevo."));
      return;
    }
    showLoadError(error);
  }
}

function initializeRevealEffects() {
  if (!("IntersectionObserver" in window)) return;
  revealObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-visible");
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });
}

function initializeNavigation() {
  const menuButton = document.getElementById("menu-toggle");
  const nav = document.getElementById("site-nav");

  menuButton.addEventListener("click", () => {
    const isOpen = menuButton.getAttribute("aria-expanded") === "true";
    menuButton.setAttribute("aria-expanded", String(!isOpen));
    menuButton.setAttribute("aria-label", isOpen ? "Abrir menu" : "Cerrar menu");
    nav.classList.toggle("is-open", !isOpen);
  });

  nav.addEventListener("click", (event) => {
    if (event.target.closest("a")) {
      menuButton.setAttribute("aria-expanded", "false");
      menuButton.setAttribute("aria-label", "Abrir menu");
      nav.classList.remove("is-open");
    }
  });
}

initializeRevealEffects();
initializeNavigation();
searchInput.addEventListener("input", renderProjects);
document.addEventListener("keydown", (event) => {
  const target = event.target;
  const isEditing = target instanceof HTMLElement
    && (target.isContentEditable || ["INPUT", "TEXTAREA", "SELECT"].includes(target.tagName));
  if (event.key === "/" && !event.metaKey && !event.ctrlKey && !event.altKey && !isEditing) {
    event.preventDefault();
    searchInput.focus();
  }
});
retryButton.addEventListener("click", loadProjects);
document.getElementById("footer-year").textContent = String(new Date().getFullYear());
loadProjects();
