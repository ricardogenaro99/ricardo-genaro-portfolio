# ricardo-genaro-portfolio — Resumen Ejecutivo y Alcance

## Cómo se hizo este análisis
Este análisis se realizó mediante una inspección a fondo de la estructura local del repositorio, incluyendo archivos de configuración del proyecto (`package.json`, `vite.config.js`, `vercel.json`), puntos de entrada de renderizado (`src/index.js`, `src/App.js`), enrutamiento (`src/app/components/main/components/Main.js`), vistas principales (`src/app/pages/`) y la base de datos de constantes globales (`src/app/shared/utils/globalConsts.js`). Al ser un proyecto frontend estático (SPA), no hay base de datos ni servidor propio que analizar.

**Última actualización:** 2026-12-27

---

## Resumen Ejecutivo
El proyecto `ricardo-genaro-portfolio` es la aplicación web personal de Ricardo Genaro (Tech Lead Backend). Funciona como su portafolio profesional interactivo, diseñado bajo una estética **inmersiva de IDE / editor de código** en tema oscuro, simulando la experiencia de VS Code con fuentes monoespaciadas (`Fira Code`), barra de pestañas de archivos, explorador de directorios lateral y numeración de líneas de código. El sitio sirve para presentar su perfil, experiencia laboral, habilidades técnicas, proyectos desarrollados y canales de contacto a reclutadores y stakeholders del sector de software.

---

## Alcance Funcional

La aplicación está organizada en una arquitectura de pestañas interactivas tipo editor de código:

1. **Página de Inicio (Hero - `/`):**
   * Saludo, nombre y avatar.
   * Declaración de su rol principal (*Tech Lead Backend*).
   * Acciones `ver-proyectos` y `contáctame`.
   * Enlaces a su perfil de GitHub y a su blog (genaro-space), escritos como constantes de código.
   * El menú superior lleva a las cuatro secciones; `_blog` va aparte y abre genaro-space en una pestaña nueva.

2. **Sobre Mí (`/sobre-mi`):**
   * Archivo `SobreMi.md` — Presentación profesional completa con texto en bloque de comentario de código.
   * Directorio `formacion-experiencia/`:
     * `experiencia_laboral.md` — Historial laboral detallado por empresa.
     * `formación_académica.md` — Formación universitaria y certificaciones.
   * Directorio `aptitudes/`:
     * `stack.md` — Tecnologías por categoría (backend, AWS, datos, procesos y calidad, frontend).
   * **Comportamiento:** Al seleccionar un archivo en el explorador lateral, la barra de pestañas activa la pestaña correspondiente y el editor muestra **únicamente el contenido de ese archivo aislado**. Los directorios se representan con iconos de carpeta y los archivos con icono de Markdown (`.md`).

3. **Proyectos Explorer (`/proyectos`):**
   * Filtros por tecnología (solo se ofrecen los que usa al menos un proyecto).
   * **Se entra sin filtros seleccionados**, con todos los proyectos a la vista; pulsar una tecnología muestra solo los que la usan.
   * Al activar/desactivar filtros, la galería se recalcula en tiempo real.
   * Lista abierta con números de línea (`CardProyecto`): los tres destacados con captura y el resto en filas de texto. Cada proyecto se abre como archivo en `/proyectos/<slug>` (`ProjectFile`), con resumen, enlaces y captura arriba (si tiene pantalla), recorrido, decisiones y tecnologías. Hoy son siete: `kinpet`, `quena`, `genaro-space`, `aws-cdk-nestjs`, `scaffolder`, `workfast` e `inicip`.
   * Los iconos de los filtros laterales salen de `TechIcon`; en la lista y en los archivos las tecnologías van como texto.
   * Enlaces a los sitios publicados, repositorios o paquetes de cada proyecto (`ProjectLinks`).

4. **Contáctame (`/contactame`):**
   * Formulario de contacto con validación y vista previa en tiempo real del mensaje (layout de dos columnas).
   * Sección de valores/información de contacto renderizada con estilo de variables de código.
   * Mientras envía muestra `enviando…` y, al terminar, "Mensaje enviado" con la opción de escribir otro.
   * En pantallas móviles las dos columnas se colapsan en una sola.

5. **Error 404:** Las rutas desconocidas muestran una página propia, con enlaces al inicio y a los proyectos, y responden con estado 404 en Vercel (el build copia `index.html` a `404.html`).

---

## Alcance Técnico

### Stack
* **Lenguaje:** JavaScript (ES6+).
* **Framework Frontend:** React 18.3.
* **Manejador de Rutas:** React Router DOM 7.18, con hash para los archivos de Sobre Mí.
* **Estilado:** Styled Components 5.3 (CSS-in-JS) y Vanilla CSS para configuraciones globales (`index.css`).
* **Iconografía:** `react-icons` (sub-paquetes: `si`, `fa`, `ri`).
* **Tipografía de código:** `Fira Code` (Google Fonts).
* **Build y desarrollo:** Vite 6, con Node.js 26 y pnpm 12.
* **Pruebas:** Vitest 4 con Testing Library y jsdom.
* **Formato:** Prettier 2.

### Arquitectura

El proyecto sigue una arquitectura modular en el frontend:

* **`src/app/pages/`:** Vistas de primer nivel mapeadas con las rutas del enrutador. Cada página gestiona su propio scroll ref, tabs y state.
* **`src/app/components/`:** Componentes modulares específicos de cada sección (Inicio, Sobre Mí, Proyectos, Contacto).
* **`src/app/hooks/`:** `useForm` (formulario y envío) y `usePageMeta` (título, descripción, canonical y `noindex` por ruta).
* **`src/app/shared/`:**
  * `components/` — Componentes genéricos de UI reutilizables:
    * `EditorTabBar` — Barra de pestañas tipo VS Code con soporte de `path` + `hash`.
    * `TechIcon` — Mapeador centralizado de strings a iconos SVG de tecnologías.
    * `Enumeracion` — Numerador de líneas de código (columna izquierda del editor).
    * `ComentMultiple` — Bloque de texto estilo comentario multi-línea (`/** ... **/`).
    * `Explorer` — Panel lateral de explorador de archivos y directorios.
    * `ImageWithSkeleton` — Imagen con fondo plano mientras carga.
  * `utils/` — Constantes globales (`globalConsts.js`) y funciones de utilidad (`globalFuntions.js`).
  * `styles/` — Breakpoints (`Breakpoints.js`), respuesta al pulsar (`pressable.js`) y colores de sintaxis (`CodeStyle.js`).
  * `validators/` — Reglas y mensajes del formulario de contacto.
* **`src/app/templates/Templates.js`:** Plantillas de layout reutilizables:
  * `ContainerExplorerAndContentTemplate` — Grid de dos columnas (explorer + editor).
  * `EditorPaneTemplate` — Contenedor del panel de edición con barra de tabs fija en la parte superior.
  * `WorkStationSectionTemplate` — Área de scroll del contenido del editor.
  * `ContentGridTemplate` — Grid flexible de columnas para layouts de dos paneles (Contacto).

### Patrones de Navegación
* **Hash-based routing:** Las sub-secciones de `Sobre Mí` usan hash anchors (`/sobre-mi/aptitudes#stack`) para navegar a secciones específicas dentro de la misma vista.
* **Aislamiento de contenido por hash:** `ModelContentSobreMi` filtra el array de items según el `location.hash` activo, renderizando únicamente el item correspondiente al archivo seleccionado.
* **Archivos de proyecto por ruta:** `/proyectos/:slug?` muestra la lista o el archivo. Un slug desconocido da 404. Al volver, la lista recupera su posición, sus filtros y el foco en el proyecto de origen.
* **Scroll reset por pathname:** Un `useEffect` vinculado a `location.pathname` restablece `scrollTop = 0` al cambiar de sección principal (Sobre Mí y Contáctame), sin afectar la navegación por hash.
* **Concordancia sidebar-tabs 1-a-1:** En Sobre Mí, cada item del explorador lateral tiene su pestaña individual en `EditorTabBar`. Al seleccionar un item, su pestaña se activa por coincidencia de `pathname + hash`.

### Responsividad
* **Breakpoints** definidos en `src/app/shared/styles/Breakpoints.js`.
* **`≤ tabletM (830px)`:** La barra de pestañas (`EditorTabBar`) se oculta, salvo en Sobre Mí, el error 404 y la barra de archivos de la ficha de proyecto, donde se desplaza en horizontal; los filtros de Proyectos pasan del panel lateral a botones sobre la lista. El layout de dos columnas (explorer + editor) cambia a una sola columna vertical, con alturas fluidas (`height: auto`) para scroll nativo del navegador.
* **`≤ laptopS (1124px)`:** El `WorkStationSectionTemplate` cambia de scroll local a `overflow: visible`, permitiendo que la página entera se desplace. Los dos paneles de Contáctame pasan a una columna.
* **`≤ mobileL (463px)`:** Ajustes finos de tamaños y márgenes.

### Integraciones
* **Vercel:** Alojamiento del sitio. `vercel.json` declara una rewrite por ruta, para que las desconocidas respondan 404.
* **WhatsApp y correo:** Enlaces directos definidos en `globalConsts.js` (`URL_WSP`, `URL_MAIL`).
* **FormSubmit:** Envío del formulario de contacto sin backend propio (`src/app/hooks/useForm.js`).

### Dependencias Clave
* `styled-components`: Motor de estilos CSS-in-JS para encapsulación de diseño dinámico.
* `react-icons`: Librería de iconos vectoriales (Simple Icons, Font Awesome, Remix Icon).
* `react-router-dom`: Enrutamiento declarativo del lado del cliente con soporte de hash.
* `web-vitals`: Instalada, pero `reportWebVitals()` se llama sin función, así que hoy no mide ni envía nada.

### Configuración y Despliegue
* **Comando de Desarrollo:** `pnpm start` (puerto 3000)
* **Comando de Producción:** `pnpm run build` (genera bundle estático optimizado en `build/`)
* **Pruebas:** `pnpm test`
* **Hosting:** Despliegue estático en Vercel. `master` es producción; cada PR genera un despliegue de prueba.
* **Ramas:** rama propia → `develop` → `master`, siempre con PR.
* **Hook `pre-push`:** `.husky/pre-push` avisa al subir varios commits directamente a `develop` o `master`. No se instala solo: se activa con `git config core.hooksPath .husky`.

---

## Estructura del Proyecto

```
src/
├── app/
│   ├── assets/               # Recursos multimedia locales (avatar e imágenes de proyectos)
│   ├── components/           # Componentes modulares por sección
│   │   ├── hola/
│   │   ├── main/             # Rutas de la aplicación
│   │   ├── sobre-mi/
│   │   │   ├── pathNameLink.js              # Experiencia, formación y stack
│   │   │   └── components/
│   │   │       ├── ModelContentSobreMi.js   # Renderizador con filtrado por hash
│   │   │       ├── ItemListSpanDefault.js   # Links del explorador lateral (.md)
│   │   │       ├── SobreMiIndex.js          # Contenido del archivo SobreMi.md
│   │   │       ├── SobreMiFormacionExperiencia.js
│   │   │       └── SobreMiAptitudes.js
│   │   ├── proyectos/
│   │   │   └── components/
│   │   │       ├── CardProyecto.js          # Fila de proyecto (React.memo)
│   │   │       ├── ProjectFile.js           # Archivo de un proyecto (/proyectos/<slug>)
│   │   │       ├── ProjectLinks.js          # Enlaces a sitios y repositorios
│   │   │       ├── ProjectFilesTree.js      # Árbol de archivos en el panel lateral
│   │   │       └── ItemCheckSpanDefault.js  # Filtro de tecnología en sidebar
│   │   └── contactame/
│   ├── helpers/              # helpHttp (fetch con límite de 10 s)
│   ├── hooks/                # useForm, usePageMeta
│   ├── pages/                # Vistas de primer nivel y sus tests
│   │   ├── Hola.js
│   │   ├── SobreMi.js        # Página con tabs, scroll reset y rutas anidadas
│   │   ├── Proyectos.js      # Lista con filtros y archivo de cada proyecto
│   │   ├── Contactame.js
│   │   └── Error404.js
│   ├── shared/
│   │   ├── components/
│   │   │   ├── EditorTabBar.js    # Barra de pestañas tipo VS Code
│   │   │   ├── TechIcon.js        # Mapeador string → SVG de tecnología
│   │   │   └── editor-text-style/ # Enumeracion, ComentMultiple, Coment
│   │   ├── styles/
│   │   │   ├── Breakpoints.js
│   │   │   ├── CodeStyle.js
│   │   │   └── pressable.js
│   │   ├── validators/          # Validación del formulario
│   │   └── utils/
│   │       ├── globalConsts.js    # Datos estáticos (PROJECTS, ICONS_TECH, enlaces)
│   │       └── globalFuntions.js
│   └── templates/
│       └── Templates.js           # Plantillas de layout (Explorer, Editor, Grid)
├── index.css                      # Variables CSS globales y reset
└── index.js                       # Punto de montaje React 18
```

---

## Notas y Limitaciones

* **Frontend Estático:** El portafolio no requiere de base de datos local ni servidor, ya que consume datos directamente del archivo de constantes estáticas `globalConsts.js` y de `pathNameLink.js` (Sobre Mí).
* **Datos de Proyectos:** El filtrado de tecnologías se realiza completamente en memoria utilizando el estado local de React, lo que brinda una respuesta de UI instantánea sin latencia de red.
* **Aislamiento de Secciones:** El componente `ModelContentSobreMi` depende del `location.hash` para determinar qué contenido renderizar. Si se accede sin hash o con uno desconocido, muestra el primer item de la lista como fallback.
* **Código sin uso:** `src/app/hooks/useWindowDimensions.js` y `GridAutoFitTemplate` no se usan en ningún sitio.
* **Concordancia Sidebar-Tabs:** En Sobre Mí, el sistema de archivos del explorador y las pestañas se mantienen sincronizados mediante rutas absolutas + hash anchors. Los nombres de archivo en el sidebar incluyen la extensión `.md` para concordar visualmente con las pestañas.
