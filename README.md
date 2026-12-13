# I Rally & Concentración Histórica Classic Motor (`IRallyEFP`)

Trabajo Evaluable **DIW-T1** — Diseño de Interfaces Web (2º DAW · Joyfe, curso 2026/2027).  
**Autor:** Emilio Freire Peris

## Enlaces del proyecto

- **Repositorio público (GitHub):** https://github.com/EmilioFPCA/I-RALLY-EFP-ANGULAR
- **Aplicación desplegada en producción:** *(Pendiente de añadir URL de Vercel / Netlify / GitHub Pages)*

## Secciones y arquitectura

Aplicación desarrollada en **Angular 22** utilizando exclusivamente **Standalone Components**, enrutado nativo con `provideRouter` (`withComponentInputBinding`), gestión de estado reactivo con **Angular Signals** (`signal`, `computed`, `effect`), consumo de datos desde JSON local (`public/data/vehiculos.json` e `itinerario.json`), **SCSS modular** con tokens en `src/styles/_variables.scss`, metodología **BEM** y estrategia **Mobile-First** (`375px`, `768px`, `1440px`).

- `/inicio` — Presentación con vídeo en bucle, bloque de vehículos destacados por categoría y mapa de localización del Circuito del Jarama.
- `/catalogo` — Catálogo interactivo filtrable en tiempo real por búsqueda, categoría y década mediante Signals.
- `/catalogo/:id` — Ficha técnica detallada con formato de cuaderno de homologación y animación 3D responsive (bloc vertical en móvil, doble página en tablet/escritorio), cargada mediante `vehiculoResolver`.
- `/itinerario` — Cronograma de etapas sincronizado con un mapa interactivo de **Leaflet** (OpenStreetMap).
- `/inscripcion` — Formulario reactivo de inscripción de participantes y vehículos con validación y vista previa de imagen.
- `/guia-estilo` — Guía de estilo interactiva en vivo (paleta cromática con copia de HEX, tipografías, espaciados, botones y componentes base).

## Ejecución en local

```bash
npm install
ng serve
```

Para compilar para producción:

```bash
ng build
```

## Declaración del uso de herramientas de apoyo e Inteligencia Artificial

Durante el desarrollo del proyecto se han utilizado herramientas de Inteligencia Artificial (asistentes de programación en el entorno de desarrollo) como apoyo en las siguientes áreas:

- **Maquetación y estilos SCSS:** estructuración inicial de tokens en `_variables.scss`, mixins responsive Mobile-First, nomenclatura BEM y ajustes de animaciones CSS 3D.
- **Lógica Angular y componentes:** apoyo en la estructura del filtrado con Signals, configuración de formularios reactivos, integración de la librería Leaflet con OpenStreetMap y centralización de tiempos de animación en un servicio dedicado (`Animaciones`).
- **Revisión y auditoría:** verificación frente al checklist técnico del enunciado, accesibilidad básica (`lang`, `alt`, `:focus-visible`) y comprobación de compilación (`ng build`).

**Validaciones realizadas:** se ha revisado el código generado archivo por archivo, comprobado el funcionamiento de todas las rutas, filtros, formulario, mapa y animaciones en local, verificado el diseño responsive en los puntos de ruptura `375px`, `768px` y `1440px`, y validado la compilación de producción sin errores.

---

> «El alumno debe ser capaz de explicar y modificar en directo cualquier parte de su código; lo que no sepa explicar no se considerará de su autoría».
