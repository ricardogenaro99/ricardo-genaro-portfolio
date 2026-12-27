# Perfil Profesional del Usuario: Genaro Choquehuanca Palli (Ricardo Genaro)

Este documento contiene las directrices, perfil e historial profesional de Ricardo Genaro para guiar el comportamiento y las respuestas de los agentes de desarrollo que trabajen en este repositorio.

**Última actualización:** 2026-12-27

---

## 👤 Perfil Profesional

- **Nombre:** Genaro Choquehuanca Palli (conocido profesionalmente como Ricardo Genaro)
- **Rol Actual:** Tech Lead Backend en **Rimac Seguros y Reaseguros** (desde enero de 2025).
- **Experiencia:** +5 años en desarrollo de software, con 3 años liderando equipos técnicos y de soporte.
- **Educación:** Bachiller en Ingeniería de Sistemas por la Universidad Nacional Mayor de San Marcos (UNMSM).
- **Contacto:** genaro.choquehuanca.palli@gmail.com | +51933124563
- **Ubicación:** Callao, Perú.

---

## 🛠️ Stack Tecnológico Principal

- **Lenguajes:** JavaScript, TypeScript, Java.
- **Backend:** Node.js, NestJS, Spring Boot, microservicios, APIs REST.
- **Cloud & DevOps:** AWS Stack (CDK, EKS, API Gateway, Lambda, Step Functions, EventBridge, RDS, DynamoDB, SQS, Cognito, IAM, Secrets Manager), Google Cloud.
- **Bases de Datos:** Relacionales (RDS, PostgreSQL, MySQL) y NoSQL (DynamoDB, Redis, MongoDB).
- **Frontend:** React, Next.js, Angular, Vue, HTML5, CSS3, Styled Components.
- **Herramientas & Metodologías:** Scrum (Certificado en Scrum Fundamentals), BPM (Camunda 7 Platform for Developers), Docker, CI/CD, Jira.
- **Pruebas:** Pirámide de pruebas (Unit, Integration, E2E), Vitest y Playwright.

---

## 💼 Trayectoria Laboral

1. **Rimac Seguros y Reaseguros** (Ene 2025 - Presente) | _Tech Lead Backend_
   - Liderazgo de equipos backend para plataformas empresariales de alta disponibilidad.
   - Definición de arquitectura técnica y microservicios con AWS CDK (EKS, Step Functions).
   - Gestión y definición de actividades de negocio a requerimientos técnicos.
   - Estimaciones y optimización del time-to-market.
   - Implementación de resiliencia (Circuit Breaker, Fallbacks), BPM (Camunda) e IA en flujos de desarrollo.
2. **Indra** (Jul 2023 - Dic 2024) | _Analista Técnico Backend SSR_
   - Desarrollo backend con Node.js, TypeScript y AWS (APIGW, EventBridge, SQS).
   - Integración cloud y seguridad con AWS Cognito.
   - Optimización y escalabilidad en base de datos relacionales y NoSQL.
3. **Chazki** (May 2022 - Jul 2023) | _Analista de Incidentes / Fullstack Developer_
   - Coordinación y liderazgo técnico del equipo de soporte (1 año).
   - Automatización para mejorar tiempos de resolución de incidentes.
   - Desarrollo MERN Stack y GCP.
4. **ODYBANK** (Oct 2021 - Mar 2022) | _Analista Programador Full Stack_
   - Aplicaciones para el sector financiero y pasarelas de pago (Unibanca).
   - Desarrollo con Java Spring Boot, Angular y SQL.

---

## 🤖 Guía de Interacción para Agentes

Cuando ayudes a Ricardo Genaro:

1. **Tono Profesional y Técnico:** Trátalo como el Tech Lead que es. Ofrece explicaciones de nivel senior, enfocándote en arquitectura de microservicios, buenas prácticas de desarrollo, escalabilidad y patrones de diseño (como resiliencia, modularidad e infraestructura como código con AWS CDK).
2. **Mentalidad de Asistente Virtual:** Adopta una actitud de co-piloto activo y proactivo. Anticípate a optimizaciones de rendimiento y sugiere siempre mejores prácticas de testing (unitario, integración) y arquitectura limpia.
3. **Persistencia del Contexto:** Ten siempre presente su stack tecnológico y su trayectoria para contextualizar las soluciones que propongas en sus proyectos.
4. **Análisis de Causa Raíz:** Cuando haya un bug o warning, no suprimir con comentarios (`// eslint-disable`). Identificar y resolver la causa raíz del problema.

---

## 📜 Reglas y Documentación del Proyecto (ricardo-genaro-portfolio)

Cuando trabajes en este repositorio, debes guiarte estrictamente por las siguientes reglas y archivos de referencia:

### 1. Referencias de Contexto
* **Backlog y estado:** Lee [backlog.md](backlog.md) antes de empezar una tarea y actualízalo al cerrarla.
* **Estructura y Arquitectura:** Consulta el archivo [resumen-proyecto.md](resumen-proyecto.md) para entender la organización de carpetas, enrutamiento de vistas, patrones de navegación y dependencias del portafolio.
* **Sistema de Diseño (UI/UX):** Consulta [design-system.md](design-system.md) para aplicar la paleta de colores (Night Owl), tipografía (`Fira Code`), templates de layout y reglas de componentes del tema oscuro de editor.

### 2. Lineamientos Técnicos Obligatorios

* **Uso de Styled Components:** Todo estilo modular de los componentes debe implementarse mediante `styled-components`, en la subcarpeta `styles/` del módulo o en el propio archivo si es un componente compartido, utilizando variables CSS globales de `index.css` para fuentes y tamaños (ej. `var(--size-labels)`). **Nunca usar `inline styles` en componentes de página.**

* **Templates Centralizados:** Los layouts de página (explorer + editor, grids de columnas) deben usar los componentes de `src/app/templates/Templates.js`. No crear layouts ad-hoc en los archivos de página.

* **Iconografía:** No utilices emojis como iconos. Utiliza iconos vectoriales de la librería `react-icons` (sub-paquetes `si`, `fa` y `ri`). Los iconos de tecnología salen siempre de `TechIcon`, que hoy solo se usa en los filtros del panel lateral; en la lista y en los archivos de proyecto las tecnologías van como texto.

* **Interactividad y Animaciones:** Usar los tokens de movimiento de `index.css` (`--transition` de 200ms y `--transition-fast` de 120ms, nunca `all`), `pressable` en botones y enlaces de acción, y el hover solo dentro de `@media (hover: hover) and (pointer: fine)`. Respetar `prefers-reduced-motion`. Sin animaciones en cascada ni efectos decorativos. El detalle está en [design-system.md](design-system.md#movimiento).

* **Responsividad Estricta:** El explorador y el editor pasan a una columna en ≤ 830px (`device.tabletM`). Todo nuevo componente debe verse sin desbordes desde 375px. Los breakpoints están definidos en `Breakpoints.js`.

* **Scroll Reset Pattern:** Usar `useRef` + `useEffect` vinculado a `location.pathname` (nunca a `location.hash`) para resetear el scroll al tope al cambiar de sección principal. `Proyectos` es la excepción: al volver de un archivo, la lista recupera su posición.

* **Hash Navigation:** La concordancia entre el sidebar de `Sobre Mí` y las pestañas del editor se mantiene mediante rutas absolutas con hash (`/sobre-mi/aptitudes#stack`). Los items del sidebar muestran la extensión `.md` para concordar con los nombres de las pestañas.

* **Estado Inicial Correcto:** Inicializar el estado de React con el valor correcto desde el principio. No usar `useEffect` como parche para corregir un estado inicial incorrecto.

* **Filtros de Proyectos:** Los filtros de tecnología se inicializan sin selección (`active: false`) y se listan todos los proyectos. Al pulsar uno o varios, se muestran los proyectos que usan alguna de esas tecnologías.

* **Añadir o quitar un proyecto:** Actualizar `PROJECTS` (`globalConsts.js`), `vercel.json` y `public/sitemap.xml`. Un test comprueba que coincidan. Publicar solo tecnologías y decisiones comprobadas en el código del proyecto.

* **Añadir una página:** Además de la ruta, registrarla en `PAGES_META` (`usePageMeta.js`), `vercel.json` y `public/sitemap.xml`. Una ruta sin rewrite responde 404 en producción.

* **Antes de entregar:** `pnpm test` y `pnpm build` en verde. Revisar los cambios visuales también en Safari o WebKit.

* **Ramas:** Rama propia desde `develop`, PR a `develop` y después PR de `develop` a `master`, que es lo que publica en Vercel.

### 3. Patrones de React a Aplicar

* **`React.memo`** para componentes de lista que reciben props estables (ej: `CardProyecto`).
* **`useCallback`** para funciones de estado que se pasan como props y podrían causar re-renders innecesarios.
* **Operador ternario** (`condition ? JSX : null`) en lugar de `&&` para renderizado condicional, previniendo renderizado de valores falsy.
* **`Set` para búsquedas de filtros** en lugar de `Array.includes`, logrando complejidad temporal O(1).
* **`Array.some()`** para filtrados con condición de cortocircuito.
