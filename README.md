# Portafolio ITSON

Portafolio publico e independiente del backoffice. Consulta proyectos sin login en:

`GET https://portfolio-api-three-black.vercel.app/api/v1/publicProjects/269832`

El ID esta definido en `app.js` (`ITSON_ID`). Cambialo si los proyectos pertenecen a otra cuenta. Cuando la API devuelve un perfil sin proyectos, la pagina muestra un estado vacio; los errores de red y perfiles inexistentes se explican en la interfaz.

## Ejecutar localmente

Sirve esta carpeta con una extension como Live Server en VS Code o con el servidor incluido en Python:

```powershell
python -m http.server 5500
```

Abre `http://localhost:5500`. No abras `index.html` directamente como archivo: el navegador necesita un origen HTTP para consultar la API.

La lista admite filtro instantaneo por titulo, descripcion o tecnologia. Los proyectos, tecnologias e imagenes se crean desde el backoffice y se obtienen del endpoint publico.

## Publicar en GitHub Pages

El workflow `Deploy Portfolio to GitHub Pages` publica el sitio automaticamente al subir cambios a `main`. Tambien se puede ejecutar manualmente desde la pestana Actions.
