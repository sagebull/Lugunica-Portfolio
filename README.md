# Portafolio ITSON

Portafolio publico e independiente del backoffice. Consulta proyectos sin login en:

`GET https://portfolio-api-three-black.vercel.app/api/v1/publicProjects/269832`

El ID esta definido en `app.js` (`ITSON_ID`). Cambialo si los proyectos pertenecen a otra cuenta. Las actividades de clase se muestran desde `activities.js` y no dependen de la API; asi permanecen disponibles aunque el perfil de proyectos no cargue.

## Evidencias y actividades

Los materiales publicados se organizan en:

- `activities/evidence/`: PDFs, ejercicios individuales y coleccion Postman.
- `activities/packages/`: proyectos y ejercicios agrupados en archivos ZIP.

Los paquetes de codigo no incluyen historiales `.git`. El paquete de la pagina de series contiene solo HTML y CSS, sin las ilustraciones con derechos de autor. Las capturas de plataformas de terceros tampoco se publican.

## Ejecutar localmente

Sirve esta carpeta con una extension como Live Server en VS Code o con el servidor incluido en Python:

```powershell
python -m http.server 5500
```

Abre `http://localhost:5500`. No abras `index.html` directamente como archivo: el navegador necesita un origen HTTP para consultar la API.

La lista de proyectos admite filtro instantaneo por titulo, descripcion o tecnologia. Las actividades tambien se pueden filtrar por titulo, categoria o tema. Los proyectos, tecnologias e imagenes se crean desde el backoffice y se obtienen del endpoint publico.

## Actualizar GitHub Pages

Al actualizar el repositorio, incluye `index.html`, `app.js`, `activities.js`, `styles.css`, el workflow y la carpeta completa `activities/`. El workflow copia estos archivos y evidencias al sitio publicado.

## Publicar en GitHub Pages

El workflow `Deploy Portfolio to GitHub Pages` publica el sitio automaticamente al subir cambios a `main`. Tambien se puede ejecutar manualmente desde la pestana Actions.
