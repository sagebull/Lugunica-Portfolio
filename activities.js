const activities = [
  {
    category: "Investigación",
    title: "Protocolo de Internet (IP)",
    description: "Investigación introductoria sobre el protocolo IP y su función en la comunicación entre dispositivos.",
    mark: "IP",
    files: [{ label: "Abrir PDF", href: "activities/evidence/ip-internet-protocol.pdf", newTab: true }]
  },
  {
    category: "Investigación",
    title: "Browser Object Model (BOM)",
    description: "Material de investigación sobre el modelo de objetos del navegador.",
    mark: "BOM",
    files: [{ label: "Abrir PDF", href: "activities/evidence/bom-research.pdf", newTab: true }]
  },
  {
    category: "Java",
    title: "Java SE y Jakarta EE",
    description: "Comparación de las plataformas Java SE y Jakarta EE, con la investigación y la práctica HTML/CSS.",
    mark: "Java",
    files: [
      { label: "Abrir investigación (PDF)", href: "activities/evidence/java-se-vs-jakarta-ee.pdf", newTab: true },
      { label: "Descargar código (ZIP)", href: "activities/packages/java-se-jakarta-ee-source.zip", download: true }
    ]
  },
  {
    category: "Investigación",
    title: "Sitio web y aplicación web",
    description: "Documento comparativo sobre las características de un sitio web y una aplicación web.",
    mark: "WEB",
    files: [{ label: "Abrir PDF", href: "activities/evidence/website-vs-web-app.pdf", newTab: true }]
  },
  {
    category: "HTML",
    title: "Listas HTML",
    description: "Investigación y práctica de listas ordenadas, no ordenadas y anidadas.",
    mark: "OL",
    files: [
      { label: "Abrir investigación (PDF)", href: "activities/evidence/html-lists-research.pdf", newTab: true },
      { label: "Descargar práctica (HTML)", href: "activities/evidence/html-lists-practice.html", download: true }
    ]
  },
  {
    category: "HTML",
    title: "Estructura HTML y listas",
    description: "Ejercicio de estructura de documento y listas anidadas.",
    mark: "HTML",
    files: [{ label: "Descargar código (HTML)", href: "activities/evidence/html-structure-practice.html", download: true }]
  },
  {
    category: "HTML",
    title: "Formulario de registro",
    description: "Práctica de controles de formulario, etiquetas y estilos CSS.",
    mark: "FORM",
    files: [{ label: "Descargar código (ZIP)", href: "activities/packages/registration-form-source.zip", download: true }]
  },
  {
    category: "HTML",
    title: "Horario de clases",
    description: "Ejercicio de tablas HTML con materias distribuidas por día y hora.",
    mark: "TABLE",
    files: [{ label: "Descargar código (HTML)", href: "activities/evidence/class-schedule.html", download: true }]
  },
  {
    category: "HTML/CSS",
    title: "Club universitario de tecnología",
    description: "Página de práctica con información, actividades, horario y formulario de inscripción.",
    mark: "CLUB",
    files: [{ label: "Descargar código (ZIP)", href: "activities/packages/technology-club-source.zip", download: true }]
  },
  {
    category: "JavaScript",
    title: "Práctica DOM: reactivos",
    description: "Ejercicios de selección y creación de elementos, eventos y manipulación del DOM.",
    mark: "DOM",
    files: [{ label: "Descargar código (ZIP)", href: "activities/packages/dom-reactivos-source.zip", download: true }]
  },
  {
    category: "JavaScript",
    title: "Ejercicios de JavaScript",
    description: "Prácticas interactivas de descuentos, conversión de tiempo, temperaturas, cajero y ventas.",
    mark: "JS",
    files: [{ label: "Descargar código (ZIP)", href: "activities/packages/javascript-exercises.zip", download: true }]
  },
  {
    category: "JavaScript",
    title: "Funciones en JavaScript",
    description: "Funciones para operaciones, validación de números, paridad, primalidad y conversión binaria.",
    mark: "ƒ()",
    files: [{ label: "Descargar código (ZIP)", href: "activities/packages/javascript-functions.zip", download: true }]
  },
  {
    category: "JavaScript",
    title: "Servicio de portafolio",
    description: "Ejercicio de programación orientada a objetos para guardar, actualizar y eliminar proyectos.",
    mark: "POO",
    files: [{ label: "Descargar código (JS)", href: "activities/evidence/portfolio-service.js", download: true }]
  },
  {
    category: "APIs",
    title: "Colección Postman: FakeStore API",
    description: "Colección de solicitudes para practicar el consumo de endpoints de una API de demostración.",
    mark: "API",
    files: [{ label: "Descargar colección (JSON)", href: "activities/evidence/fakestore-api.postman_collection.json", download: true }]
  },
  {
    category: "Proyectos",
    title: "Explorador de personajes",
    description: "Proyecto web que consulta una API pública y permite buscar personajes de Rick and Morty.",
    mark: "API",
    files: [{ label: "Descargar proyecto (ZIP)", href: "activities/packages/rick-and-morty-api-project.zip", download: true }]
  },
  {
    category: "Proyectos",
    title: "Gestor de proyectos",
    description: "Interfaz de portafolio para capturar y mostrar datos de proyectos.",
    mark: "CRUD",
    files: [{ label: "Descargar código (ZIP)", href: "activities/packages/doom-portfolio-project.zip", download: true }]
  },
  {
    category: "Proyectos",
    title: "DogoPedia",
    description: "Maquetación de una pantalla de inicio de sesión y una sección de restaurantes.",
    mark: "WEB",
    files: [{ label: "Descargar proyecto (ZIP)", href: "activities/packages/dogopedia-project.zip", download: true }]
  },
  {
    category: "Proyectos",
    title: "Galería virtual",
    description: "Interfaz para organizar fotografías en una galería y álbumes.",
    mark: "IMG",
    files: [{ label: "Descargar proyecto (ZIP)", href: "activities/packages/virtual-gallery-project.zip", download: true }]
  },
  {
    category: "Proyectos",
    title: "Eco-store",
    description: "Maquetación de una tienda en línea con catálogo y elementos visuales de productos.",
    mark: "ECO",
    files: [{ label: "Descargar proyecto (ZIP)", href: "activities/packages/eco-store-project.zip", download: true }]
  },
  {
    category: "CSS",
    title: "Unidades de medida CSS",
    description: "Actividad comparativa sobre unidades absolutas y relativas de CSS.",
    mark: "CSS",
    files: [{ label: "Descargar actividad (ZIP)", href: "activities/packages/html-units-comparison.zip", download: true }]
  },
  {
    category: "HTML/CSS",
    title: "Página de series",
    description: "Código HTML/CSS de una página temática. El paquete omite las ilustraciones de series para no redistribuir material protegido.",
    mark: "HTML",
    files: [{ label: "Descargar código fuente (ZIP)", href: "activities/packages/series-page-source-only.zip", download: true }]
  },
  {
    category: "CSS",
    title: "Flexbox Froggy: nivel 24",
    description: "Evidencia de finalización de los ejercicios de alineación y distribución con Flexbox.",
    mark: "24/24",
    files: [{ label: "Abrir sitio oficial", href: "https://flexboxfroggy.com/#es", newTab: true }]
  },
  {
    category: "CSS",
    title: "Grid Garden: nivel 28",
    description: "Evidencia de finalización de los ejercicios de distribución con CSS Grid.",
    mark: "28/28",
    files: [{ label: "Abrir sitio oficial", href: "https://cssgridgarden.com/#es", newTab: true }]
  },
  {
    category: "CSS",
    title: "Hoja de estilos adicional",
    description: "Archivo CSS de una práctica de diseño y estilos.",
    mark: "CSS",
    files: [{ label: "Descargar código (CSS)", href: "activities/evidence/additional-styles.css", download: true }]
  },
  {
    category: "Actividad",
    title: "Referencia de tarea",
    description: "PDF proporcionado con la referencia de la actividad.",
    mark: "PDF",
    files: [{ label: "Abrir PDF", href: "activities/evidence/task-reference.pdf", newTab: true }]
  }
];

const activityGrid = document.getElementById("activity-grid");
const activitySearch = document.getElementById("activity-search");
const activityStatus = document.getElementById("activity-status");
const activityEmpty = document.getElementById("activity-empty");

function createActivityCard(activity, index) {
  const item = document.createElement("li");
  item.className = "activity-card";

  const visual = document.createElement("div");
  visual.className = "activity-visual";
  const visualLabel = document.createElement("span");
  visualLabel.className = "activity-visual-label";
  visualLabel.textContent = `EVIDENCIA / ${String(index + 1).padStart(2, "0")}`;
  visualLabel.setAttribute("aria-hidden", "true");
  visual.append(visualLabel);

  if (activity.image) {
    const image = document.createElement("img");
    image.src = activity.image.src;
    image.alt = activity.image.alt;
    image.loading = "lazy";
    image.decoding = "async";
    visual.append(image);
  } else {
    const mark = document.createElement("span");
    mark.className = "activity-visual-mark";
    mark.textContent = activity.mark;
    mark.setAttribute("aria-hidden", "true");
    visual.append(mark);
  }

  const body = document.createElement("div");
  body.className = "activity-card-body";

  const category = document.createElement("span");
  category.className = "activity-category";
  category.textContent = activity.category;

  const title = document.createElement("h3");
  title.textContent = activity.title;

  const description = document.createElement("p");
  description.className = "activity-description";
  description.textContent = activity.description;

  const links = document.createElement("div");
  links.className = "activity-links";
  for (const file of activity.files) {
    const link = document.createElement("a");
    link.className = "activity-link";
    link.href = file.href;
    link.textContent = file.label;
    if (file.download) link.setAttribute("download", "");
    if (file.newTab) {
      link.target = "_blank";
      link.rel = "noopener noreferrer";
    }
    links.append(link);
  }

  body.append(category, title, description);
  if (activity.files.length) body.append(links);
  item.append(visual, body);
  return item;
}

function renderActivities() {
  const query = activitySearch.value.trim().toLocaleLowerCase();
  const visibleActivities = activities.filter((activity) => {
    const searchableText = `${activity.title} ${activity.category} ${activity.description}`.toLocaleLowerCase();
    return searchableText.includes(query);
  });

  const fragment = document.createDocumentFragment();
  visibleActivities.forEach((activity, index) => {
    fragment.append(createActivityCard(activity, index));
  });
  activityGrid.replaceChildren(fragment);
  activityGrid.setAttribute("aria-busy", "false");
  activityEmpty.hidden = visibleActivities.length > 0;
  activityStatus.textContent = visibleActivities.length === 1
    ? "1 actividad disponible"
    : `${visibleActivities.length} actividades disponibles`;
}

activitySearch.addEventListener("input", renderActivities);
renderActivities();
