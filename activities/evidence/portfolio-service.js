class Proyecto {
  constructor(nombre, id, tecnologias, descripcion, coolaboradores, repositorio) {
    this.nombre = nombre;
    this.id = id;
    this.tecnologias = tecnologias;
    this.descripcion = descripcion;
    this.coolaboradores = coolaboradores;
    this.repositorio = repositorio;
  }
}

class SuperProyecto {
  constructor(fechaImplementacion, linkDespliegue, contactoCliente, esquemas) {
    this.fechaImplementacion = fechaImplementacion;
    this.linkDespliegue = linkDespliegue;
    this.contactoCliente = contactoCliente;
    this.esquemas = esquemas;
  }
}

class PortafolioService {
  constructor() {
    this.proyectos = [];
  }

  getProyectos() {
    return this.proyectos;
  }

  guardarProyecto(proyecto) {
    this.proyectos.push(proyecto);
  }

  eliminarProyecto(id) {
    let posicion = this.proyectos.findIndex(proyecto => proyecto.id === id);

    if (posicion !== -1) {
      this.proyectos.splice(posicion, 1);
    } else {
      console.log("No se encontro el proyecto");
    }
  }

  actualizarProyecto(id, proyecto) {
    let posicion = this.proyectos.findIndex(proyecto => proyecto.id === id);

    if (posicion !== -1) {
      this.proyectos[posicion] = proyecto;
    } else {
      console.log("No se encontro el proyecto");
    }
  }

  superActualizarProyecto(id, superProyecto) {
    let posicion = this.proyectos.findIndex(proyecto => proyecto.id === id);

    if (posicion !== -1) {
      this.proyectos[posicion] = {
        ...this.proyectos[posicion],
        ...superProyecto
      };
    } else {
      console.log("No se encontro el proyecto");
    }
  }
}

let portafolioServices = new PortafolioService();

let proyecto1 = new Proyecto(
  "Mi pagina web",
  1,
  ["HTML", "CSS", "JavaScript"],
  "Una pagina personal",
  ["Yoltzin Tonatiuh Collazo Barrera"],
  "https://github.com/ejemplo/pagina-web"
);

let proyecto2 = new Proyecto(
  "Tienda en linea",
  2,
  ["HTML", "CSS", "JavaScript"],
  "Una tienda para mostrar productos",
  ["Yoltzin Tonatiuh Collazo Barrera"],
  "https://github.com/ejemplo/tienda"
);

portafolioServices.guardarProyecto(proyecto1);
portafolioServices.guardarProyecto(proyecto2);
console.log("Proyectos guardados:");
console.log(portafolioServices.getProyectos());

let proyectoActualizado = new Proyecto(
  "Mi portafolio",
  1,
  ["HTML", "CSS", "JavaScript"],
  "Una pagina para mostrar mis proyectos",
  ["Yoltzin Tonatiuh Collazo Barrera"],
  "https://github.com/ejemplo/portafolio"
);

portafolioServices.actualizarProyecto(1, proyectoActualizado);
console.log("Proyecto actualizado:");
console.log(portafolioServices.getProyectos());

let datosExtra = new SuperProyecto(
  "2026-11-08",
  "https://ejemplo.com",
  "cliente@ejemplo.com",
  ["Esquema de la pagina", "Esquema de navegacion"]
);

portafolioServices.superActualizarProyecto(1, datosExtra);
console.log("Proyecto con datos extra:");
console.log(portafolioServices.getProyectos());

portafolioServices.eliminarProyecto(2);
console.log("Proyectos despues de eliminar:");
console.log(portafolioServices.getProyectos());
