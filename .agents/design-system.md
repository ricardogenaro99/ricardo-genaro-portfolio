# Design System Master File

> Única referencia de diseño del portafolio. Si algo de aquí no coincide con el código, manda el código y se corrige este archivo.

---

**Project:** Ricardo Genaro Portfolio
**Theme:** IDE Dark Mode (VS Code inspired)
**Last Updated:** 2026-12-27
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
| Fondo de botón | `#192735` (hover `#243241`) | `--button-gray`, `--button-gray-hover` |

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
| `--height-main`            | `100dvh` menos header y footer    | Alto del área de contenido (con `100vh` de respaldo) |

---

### Movimiento

| Token | Valor | Uso |
| --- | --- | --- |
| `--duration-fast` | `120ms` | Pulsado y casillas |
| `--duration` | `200ms` | Color, menú móvil, acordeón, avisos e imágenes |
| `--ease-out` | `cubic-bezier(0.23, 1, 0.32, 1)` | Única curva |

- `--transition` y `--transition-fast` combinan duración y curva. Las transiciones nombran sus propiedades, nunca `all`.
- **Pulsado:** `pressable` (`src/app/shared/styles/pressable.js`) aplica `scale(0.97)` a botones, filtros y enlaces de acción. No se usa en texto corrido, pestañas ni cabeceras del acordeón.
- **Lista y ficha de proyecto:** fundido con View Transitions (`useViewTransitionLocation`), de `--duration`. Solo entre rutas de `/proyectos`; sin API o con `prefers-reduced-motion` el cambio es directo.
- **Hover:** siempre dentro de `@media (hover: hover) and (pointer: fine)`.
- **`prefers-reduced-motion`:** `src/index.css` deja solo las transiciones de color y opacidad.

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
flex: 1;
max-height: 100%;
overflow-y: auto;

/* ≤ laptopS */
max-height: none;
overflow-y: visible;
```

### `ContentGridTemplate`
Grid flexible para layouts de dos paneles (ej: Contactame).
```css
display: grid;
grid-template-columns: [prop]; /* 1.3fr 1fr por defecto */
max-height: 100%;
max-width: 1200px;
overflow: hidden;

/* ≤ laptopS */
grid-template-columns: 1fr;
max-height: none;
overflow: visible;
```

---

## Component Specs

### EditorTabBar (`src/app/shared/components/EditorTabBar.js`)

Barra de pestañas que simula las tabs de archivos abiertas en VS Code.

- **Props:** `tabs: Array<{ name: string, path: string, hash?: string, closeTo?: string }>`. Con `closeTo`, la pestaña lleva una "×" que navega a esa ruta (solo Proyectos).
- **`showOnMobile`:** mantiene la barra en `≤ 830px` (Sobre mí, 404 y la barra de archivos de la ficha de proyecto).
- **Activación:** Una pestaña se marca activa cuando `location.pathname === tab.path` y `location.hash === tab.hash`. Sin hash, o con uno desconocido, se activa la primera pestaña de esa ruta.
- **Navegación:** Al hacer clic, navega a `tab.path + tab.hash` (o solo `tab.path` si no hay hash).
- **Iconos de archivo:** Se asignan según la extensión del nombre del archivo:
  - `.md` → `SiMarkdown` (verde)
  - `.json` → `SiJson` (amarillo)
  - `.js` → `SiJavascript` (amarillo dorado)
  - otros → sin icono
- **Responsivo:** Oculto en pantallas `≤ 830px`, salvo con `showOnMobile`: scroll horizontal, pestañas de 44px de alto y la activa a la vista.

```jsx
// Ejemplo de uso:
const sobreMiTabs = [
  { name: "SobreMi.md", path: "/sobre-mi", hash: "#index" },
  { name: "experiencia_laboral.md", path: "/sobre-mi/formacion-experiencia", hash: "#experiencia_laboral" },
  { name: "formación_académica.md", path: "/sobre-mi/formacion-experiencia", hash: "#formacion_academica" },
  { name: "stack.md", path: "/sobre-mi/aptitudes", hash: "#stack" },
];
<EditorTabBar tabs={sobreMiTabs} showOnMobile />
```

### TechIcon (`src/app/shared/components/TechIcon.js`)

Componente centralizado que mapea un string identificador a un icono SVG de `react-icons`.

```jsx
<TechIcon name="react" />     // → SiReact
<TechIcon name="aws" />       // → FaAws
<TechIcon name="node" />      // → SiNodedotjs
```

> **Regla:** Nunca importar iconos directamente en los componentes de datos/constantes. Siempre usar `TechIcon` como intermediario. Hoy solo lo usan los filtros del panel lateral: en la lista y en los archivos de proyecto las tecnologías van como texto (`getTechNames`).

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
- Con un hash desconocido también muestra el primero.

### Header (`src/app/shared/components/header/`)

Nombre y menú con las cuatro secciones; `_blog` va aparte y abre genaro-space en otra pestaña. En `≤ 830px` el menú se pliega tras un botón, que muestra una X mientras está abierto.

### Error404 (`src/app/pages/Error404.js`)

Un archivo abierto del editor (pestaña `404.md` y números de línea) con los enlaces `ir-al-inicio` y `ver-proyectos`. Dentro de Sobre mí, una ruta desconocida muestra solo "Seleccione un archivo.", porque el panel lateral ya ofrece la navegación.

### Formulario de contacto

El campo con el foco marca su línea en el panel de código con una barra naranja al margen, como una línea modificada de git. Mientras envía, muestra `enviando…` en una región `role="status"`. Al terminar, "Mensaje enviado" y el botón `enviar-nuevo-mensaje`. El panel de código de la derecha repite lo escrito, con la fecha local en `YYYY-MM-DD`, y es decorativo (`aria-hidden`).

### CardProyecto (`src/app/components/proyectos/components/CardProyecto.js`)

Fila de proyecto (en `React.memo`). Los destacados muestran captura a un lado; el resto, solo texto. Las tecnologías van como texto y las acciones como enlaces subrayados.

"Ver detalles" y el clic en la fila abren el archivo del proyecto (`/proyectos/<slug>`).

Los filtros están en el panel lateral en escritorio y en botones sobre la lista por debajo de `830px`, nunca en ambos a la vez. Hasta `750px` los botones forman filas de tres.

### ProjectFile (`src/app/components/proyectos/components/ProjectFile.js`)

Detalle de un proyecto como archivo `.md` del editor, con dirección propia y pestaña junto a `proyectos.json`. No hay modal.

- **Orden con captura:** nombre, tipo · rol · año, resumen, enlaces, captura completa, recorrido, decisiones, tecnologías y navegación al siguiente. La captura no pasa de 16 líneas de alto, para verse en la primera pantalla; el límite se aplica por el ancho y no la deforma.
- **Orden sin captura:** igual, con los enlaces después de las tecnologías.
- **Cambiar de proyecto en `≤ 830px`:** `MobileFilesBar`, una `EditorTabBar` con un archivo por proyecto. En escritorio está oculta: lo hace el árbol del panel lateral.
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
| `mobileL`   | `463px`   | Ajustes finos de tamaños y márgenes        |
| `tabletM`   | `830px`   | Explorador y editor a columna única        |
| `laptopS`   | `1124px`  | Cambio de scroll local a scroll de página  |

El archivo define más tamaños (`mobileS`, `mobileM`, `tabletL`, `laptopM`…) para casos puntuales.

---

## Anti-Patterns (Do NOT Use)

- ❌ **Tarjetas, píldoras, degradados, sombras o resplandores** — El contenido va directo sobre el editor
- ❌ **Otra tipografía o un segundo acento de interfaz**
- ❌ **Emojis como iconos** — Usar SVG de `react-icons`
- ❌ **Inline styles en componentes de página** — Todo estilo en Styled Components de `Templates.js` o `styles/StyledComponents.js`
- ❌ **Desplazar hasta un ancla en vistas con contenido aislado** — Deja el editor a medio camino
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
- [ ] Hover solo con puntero fino y transiciones con los tokens de movimiento
- [ ] `EditorTabBar` oculto en `≤ 830px`, salvo con `showOnMobile`
- [ ] Layout responsivo probado en: 375px, 768px, 1024px, 1440px
- [ ] Sin scroll anidado en móvil
- [ ] Scroll reset funciona al cambiar de sección (no de hash)
- [ ] Cambios visuales revisados también en Safari o WebKit
- [ ] `pnpm test` y `pnpm build` en verde
- [ ] Concordancia de nombres entre sidebar y pestañas (extensión `.md`, `.json`, `.js`)
- [ ] `ModelContentSobreMi` filtra por hash activo correctamente
- [ ] Filtros de proyectos inicializados sin selección (`active: false`)
