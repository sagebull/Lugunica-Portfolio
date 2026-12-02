# Portafolio ITSON

Portafolio publico con un catalogo estatico de actividades academicas, ejercicios y proyectos de clase. El contenido se muestra desde `activities.js` y no depende de una API externa.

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

Abre `http://localhost:5500` para revisar la pagina y sus enlaces desde un servidor local.

Las actividades se pueden filtrar por titulo, categoria o tema.

## Actualizar GitHub Pages

Al actualizar el repositorio, incluye `index.html`, `app.js`, `activities.js`, `styles.css`, el workflow y la carpeta completa `activities/`. El workflow copia estos archivos y evidencias al sitio publicado.

## Publicar en GitHub Pages

El workflow `Deploy Portfolio to GitHub Pages` publica el sitio automaticamente al subir cambios a `main`. Tambien se puede ejecutar manualmente desde la pestana Actions.
