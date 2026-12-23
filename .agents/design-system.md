# Design System Master File

> **LOGIC:** When building a specific page, first check `design-system/pages/[page-name].md`.
> If that file exists, its rules **override** this Master file.
> If not, strictly follow the rules below.

---

**Project:** Ricardo Genaro Portfolio
**Theme:** IDE Dark Mode (VS Code inspired)
**Last Updated:** 2026-12-21
**Category:** Developer Tool / IDE

---

## Global Rules

### Principio: cada página es un archivo abierto

El contenido va directo sobre el editor, con números de línea y separado por líneas finas. Sin tarjetas, píldoras, fondos translúcidos, sombras ni resplandores. El color fuerte queda para el avatar y las capturas de proyectos.

### Color Palette

La fuente de verdad es `src/index.css`:

| Uso | Valor | Variable CSS |
| --- | --- | --- |
| Fondo principal | `#011627` | `--primary-color-blue` |
| Fondo activo | `#01111ff3` | `--primary-color-blue-active` |
| Texto primario | `#e5e9f0` | `--secondary-color-white` |
| Texto secundario | `#c8d6e5` | `--secondary-color-silver` |
| Texto apagado | `#7089a5` | `--secondary-color-gray` |
| Único acento de interfaz | `#fea55f` | `--accent-color-orange` |
| Error | `#cc6767` | `--accent-color-error` |
| Líneas y bordes | `#1e2d3d` | `--lines-color` |

Los demás colores (verde, violeta, crema, amarillo) son de sintaxis: solo dentro de código o iconos de archivo.

---

### Typography

Una sola familia, `Fira Code`, con pesos 400, 500 y 600. Se carga en `index.html`.

| Token | Valor | Uso |
| --- | --- | --- |
| `--size-caption` | `12px` | Contadores y notas |
| `--size-code` | `14px` | Metadatos y tecnologías |
| `--size-labels` | `15px` | Navegación y nombres de archivo |
| `--size-body` | `16px` | Texto del editor |
| `--size-title` | `20px` | Títulos dentro del archivo |
| `--size-subheadline` | `32px` | Título de página y subtítulo de portada |
| `--size-headline` | `64px` | Nombre en portada |

---

### Spacing & Layout

| Token                      | Valor                             | Uso                              |
| -------------------------- | --------------------------------- | -------------------------------- |
| `--max-width-explorer`     | `300px`                           | Ancho máximo del panel lateral     |
| `--height-header`          | `56px`                            | Alto del header principal        |
| `--height-footer`          | `50px`                            | Alto del footer                  |
| `--line-height-work-station` | `28px`                          | Ritmo de línea del editor     |

---

## Layout Templates (`src/app/templates/Templates.js`)

Todos los layouts reutilizables están centralizados en `Templates.js`. No usar `inline styles` en los componentes de página.

### `ContainerExplorerAndContentTemplate`
Grid de dos columnas: panel lateral (Explorer) + panel de contenido (Editor).
```css
display: grid;
grid-template-columns: var(--max-width-explorer) 1fr;
height: 100%;

/* ≤ tabletM */
grid-template-columns: 1fr;
grid-template-rows: auto 1fr;
height: 100%;
```

### `EditorPaneTemplate`
Contenedor del panel de edición. La barra de pestañas se ancla arriba y el contenido hace scroll internamente.
```css
display: flex;
flex-direction: column;
overflow: hidden;
height: 100%;

/* ≤ tabletM */
height: 100%;
overflow: visible;
```

### `WorkStationSectionTemplate`
Área de scroll del contenido del editor. En desktop tiene scroll local; en móvil, scroll nativo del navegador.
```css
overflow-y: auto;
height: 100%;

/* ≤ laptopS */
max-height: none;
overflow-y: visible;
```

### `ContentGridTemplate`
Grid flexible para layouts de dos paneles (ej: Contactame).
```css
display: grid;
grid-template-columns: [prop];
height: 100%;

/* ≤ tabletM */
grid-template-columns: 1fr;
```

---

## Component Specs

### EditorTabBar (`src/app/shared/components/EditorTabBar.js`)

Barra de pestañas que simula las tabs de archivos abiertas en VS Code.

- **Props:** `tabs: Array<{ name: string, path: string, hash?: string, closeTo?: string }>`. Con `closeTo`, la pestaña lleva una "×" que navega a esa ruta (solo Proyectos).
- **Activación:** Una pestaña se marca activa cuando `location.pathname === tab.path` **y** (si existe `tab.hash`) `location.hash === tab.hash`.
- **Navegación:** Al hacer clic, navega a `tab.path + tab.hash` (o solo `tab.path` si no hay hash).
- **Iconos de archivo:** Se asignan según la extensión del nombre del archivo:
  - `.md` → `SiMarkdown` (verde)
  - `.json` → `SiJson` (amarillo)
  - `.js` → `SiJavascript` (amarillo dorado)
  - otros → `RiCodeSSlashLine` (gris)
- **Responsivo:** Oculto en pantallas `≤ 830px` con `display: none`.

```jsx
// Ejemplo de uso:
const sobreMiTabs = [
  { name: "SobreMi.md", path: "/sobre-mi", hash: "#index" },
  { name: "experiencia_laboral.md", path: "/sobre-mi/formacion-experiencia", hash: "#experiencia_laboral" },
  { name: "formación_académica.md", path: "/sobre-mi/formacion-experiencia", hash: "#formacion_academica" },
  { name: "stack.md", path: "/sobre-mi/aptitudes", hash: "#stack" },
];
<EditorTabBar tabs={sobreMiTabs} />
```

### TechIcon (`src/app/shared/components/TechIcon.js`)

Componente centralizado que mapea un string identificador a un icono SVG de `react-icons`.

```jsx
<TechIcon name="react" />     // → SiReact
<TechIcon name="aws" />       // → SiAmazonwebservices
<TechIcon name="nodejs" />    // → SiNodedotjs
```

> **Regla:** Nunca importar iconos directamente en los componentes de datos/constantes. Siempre usar `TechIcon` como intermediario.

### ItemListSpanDefault (`src/app/components/sobre-mi/components/ItemListSpanDefault.js`)

Item del explorador lateral de Sobre Mí.

- Muestra el nombre del archivo **con extensión `.md`**.
- El archivo `index` se muestra como `SobreMi.md`.
- Construye rutas absolutas (`/sobre-mi/...#hash`) para evitar problemas de navegación relativa.
- Icono: `RiMarkdownFill` de `react-icons/ri`.

### ModelContentSobreMi (`src/app/components/sobre-mi/components/ModelContentSobreMi.js`)

Renderizador dinámico de contenido para las sub-secciones de Sobre Mí.

- Lee `location.hash` para determinar qué item renderizar.
- Filtra el array `items` y muestra **únicamente** el item cuyo `removeAccents(itemName)` coincide con el hash activo.
- Si no hay hash, muestra el primer item como fallback.
- **No usa `useScrollToAnchor`** — el contenido aislado siempre empieza en el tope.

### CardProyecto (`src/app/components/proyectos/components/CardProyecto.js`)

Fila de proyecto (en `React.memo`). Los destacados muestran captura a un lado; el resto, solo texto. Las tecnologías van como texto y las acciones como enlaces subrayados.

"Ver detalles" y el clic en la fila abren el archivo del proyecto (`/proyectos/<slug>`).

Los filtros están en el panel lateral en escritorio y en la fila superior por debajo de `830px`, nunca en ambos a la vez.

### ProjectFile (`src/app/components/proyectos/components/ProjectFile.js`)

Detalle de un proyecto como archivo `.md` del editor, con dirección propia y pestaña junto a `proyectos.json`. No hay modal.

- **Orden:** nombre, tipo · rol · año, resumen, recorrido, decisiones, tecnologías, enlaces, captura completa (si el proyecto tiene pantalla) y navegación al siguiente.
- **Recorrido (`flow`):** pasos con línea superior gris y flecha naranja; se apila en `≤ laptopS`. Es el único momento visual del archivo, junto con la captura.
- **Sin relleno:** si un proyecto no tiene `flow` ni `decisions`, esas secciones no aparecen.
- **Contenido:** solo datos comprobados en el código del proyecto. El detalle debe añadir algo que la lista no dice.
- **Barra lateral:** `ProjectFilesTree` sustituye a los filtros mientras hay un archivo abierto.

> Al añadir un proyecto hay que actualizar `PROJECTS`, `vercel.json` y `public/sitemap.xml`; un test comprueba que coincidan.

---

## Patrones de Scroll

### Scroll Reset por Ruta
`SobreMi` y `Contactame` implementan este patrón:
```jsx
const scrollRef = useRef(null);
useEffect(() => {
  if (scrollRef.current) {
    scrollRef.current.scrollTop = 0;
  }
}, [location.pathname]); // Solo pathname, nunca hash
```
> **Crítico:** La dependencia es `location.pathname`, **no** `location.hash`. Esto permite que la navegación por hash (anchors) funcione sin resetear el scroll.

`Proyectos` abre cada archivo arriba y, al volver, devuelve la lista a su posición, con sus filtros y el foco en el proyecto de origen.

---

## Breakpoints (`src/app/shared/styles/Breakpoints.js`)

| Name        | Max Width | Uso Principal                              |
| ----------- | --------- | ------------------------------------------ |
| `mobileL`   | `463px`   | Colapso total de columnas                  |
| `tabletM`   | `830px`   | Layout de explorador a columna única       |
| `laptopS`   | `1124px`  | Cambio de scroll local a scroll de página  |
| `laptopL`   | `1440px`  | Tope de ancho para grillas de proyectos    |

---

## Anti-Patterns (Do NOT Use)

- ❌ **Tarjetas, píldoras, degradados, sombras o resplandores** — El contenido va directo sobre el editor
- ❌ **Otra tipografía o un segundo acento de interfaz**
- ❌ **Emojis como iconos** — Usar SVG de `react-icons`
- ❌ **Inline styles en componentes de página** — Todo estilo en Styled Components de `Templates.js` o `styles/StyledComponents.js`
- ❌ **`useScrollToAnchor` en vistas con contenido aislado** — Provoca scroll al medio del pane
- ❌ **Rutas relativas en `ItemListSpanDefault`** — Usar siempre rutas absolutas con `/sobre-mi/`
- ❌ **Importar iconos en `globalConsts.js`** — El archivo de constantes debe ser puro JS, sin JSX
- ❌ **`display: flex; align-items: center`** en `MainContainer` — Genera espacio vacío superior en móviles
- ❌ **`useState(PROJECTS)` con `useEffect` de reset** — Inicializar con el estado correcto directamente
- ❌ **Transiciones > 300ms** en elementos interactivos
- ❌ **Scroll anidado en móvil** — El scroll debe ser nativo del navegador en pantallas pequeñas

---

## Pre-Delivery Checklist

Antes de entregar cualquier código de UI, verificar:

- [ ] No emojis usados como iconos (usar SVG de `react-icons`)
- [ ] Todos los estilos en Styled Components, sin `inline styles` en JSX
- [ ] `cursor: pointer` en todos los elementos clickeables
- [ ] Hover states con transiciones suaves (150-300ms)
- [ ] `EditorTabBar` oculto en `≤ 830px`
- [ ] Layout responsivo probado en: 375px, 768px, 1024px, 1440px
- [ ] Sin scroll anidado en móvil
- [ ] Scroll reset funciona al cambiar de sección (no de hash)
- [ ] Concordancia de nombres entre sidebar y pestañas (extensión `.md`, `.json`, `.js`)
- [ ] `ModelContentSobreMi` filtra por hash activo correctamente
- [ ] Filtros de proyectos inicializados sin selección (`active: false`)
