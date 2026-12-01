# Plan de Mejoras — SIAP Misiones Landing Page

**Fecha de creación:** 2026-05-27  
**Estado del proyecto:** Producción (React 19 + TypeScript + Tailwind CSS v4)

---

## Contexto

El sitio es una SPA informacional del Sistema Integrado de Administración de Personal de la provincia de Misiones. Es estático, bien estructurado y visualmente cuidado. Las mejoras propuestas se organizan por impacto y esfuerzo estimado.

---

## Prioridad Alta

### 1. SEO y Meta Tags
**Problema:** `index.html` carece de meta descripción, Open Graph tags y datos estructurados.  
**Impacto:** Visibilidad en buscadores y compartir en redes sociales.

- Agregar `<meta name="description">` con descripción del sistema
- Agregar Open Graph tags (`og:title`, `og:description`, `og:image`, `og:url`)
- Agregar `<meta name="robots" content="index, follow">`
- Definir `<link rel="canonical">`
- Agregar schema.org `GovernmentOrganization` o `WebSite` en JSON-LD

### 2. Accesibilidad (a11y)
**Problema:** Falta de atributos ARIA en componentes interactivos y sin declaración de idioma.

- Agregar `lang="es"` al tag `<html>`
- `aria-label` en todos los botones icon-only (especialmente flechas y toggle de tema)
- Verificar contraste de colores en modo claro y oscuro (WCAG AA)
- Asegurar navegación completa por teclado (focus visible en todos los elementos)
- Añadir `alt` descriptivos a todas las imágenes
- Agregar `role="navigation"` y `aria-label="Menú principal"` al `<nav>`

### 3. Optimización de Imágenes
**Problema:** `captura_siap.png` (~285KB) se carga sin optimización ni formato moderno.

- Convertir imágenes a WebP con fallback PNG
- Usar `<picture>` con `srcset` para diferentes densidades de pantalla
- Agregar `loading="lazy"` a imágenes below-the-fold
- Comprimir assets existentes (objetivo: < 100KB por imagen)

### 4. Teléfono y Email como Links Funcionales
**Problema:** El teléfono y el email están como texto plano, no como links accionables.

- Cambiar teléfono a `<a href="tel:+543764446534">`
- Cambiar email en footer a `<a href="mailto:contacto@siap.misiones.gob.ar">`

---

## Prioridad Media

### 5. Sección de Novedades Dinámicas
**Problema:** Las 3 noticias son estáticas en el código fuente; actualizar requiere un deploy.

**Opciones (de menor a mayor complejidad):**

- **Opción A (simple):** Extraer noticias a un archivo `src/data/novedades.ts` con tipado TypeScript. Para agregar noticias basta editar ese archivo sin tocar componentes.
- **Opción B (intermedia):** Consumir un archivo `public/novedades.json` que puede editarse en el servidor sin rebuild.
- **Opción C (completa):** Integrar con un headless CMS liviano (e.g., Directus, Strapi) via API REST.

*Recomendación inicial: Opción A como paso rápido, Opción B si se quiere evitar deploys para actualizaciones.*

### 6. Variables de Entorno para URLs Externas
**Problema:** URLs del portal de recibos y otros links externos están hardcodeadas en múltiples componentes.

- Crear `.env.example` con variables documentadas
- Centralizar URLs en `src/config.ts` o variables de entorno Vite (`VITE_*`)
- Facilitar cambios de URL sin búsqueda manual en el código

### 7. Limpieza de Archivos Obsoletos
**Problema:** `src/App.css` contiene estilos de la plantilla Vite que no se usan.

- Eliminar `src/App.css` y su import en `App.tsx`
- Verificar que no haya clases CSS huérfanas en `index.css`

### 8. Analytics
**Problema:** No hay ningún mecanismo de medición de uso.

- Integrar Google Analytics 4 o Plausible Analytics (privacy-friendly)
- Registrar eventos clave: clics en "Ver Mis Recibos", apertura del mapa, navegación entre secciones
- Alternativa sin cookie: `<script defer data-domain="..." src="https://plausible.io/js/script.js">`

### 9. Favicon e Identidad Visual
**Problema:** El favicon probablemente sea el ícono por defecto de Vite.

- Crear favicon con logo SIAP (PNG 32x32, 192x192, SVG)
- Agregar `apple-touch-icon` para iOS
- Agregar `manifest.webmanifest` para instalación como PWA básica

---

## Prioridad Baja / Mejoras Futuras

### 10. Sección de Preguntas Frecuentes (FAQ)
Agregar sección `#faq` con acordeón de preguntas comunes sobre el SIAP (¿cómo acceder a recibos?, ¿cómo registrarse?, etc.). Ayuda al SEO con schema `FAQPage`.

### 11. Indicador de Carga del Mapa
**Problema:** El mapa de Google Maps se activa con un click pero no tiene feedback visual de carga.

- Agregar spinner mientras el iframe carga
- Mejorar el CTA del placeholder del mapa (texto más claro)

### 12. Smooth Scroll Nativo
Verificar que el scroll hacia secciones sea suave en todos los navegadores:
```css
html { scroll-behavior: smooth; }
```
Asegurar que el offset del navbar sticky se compense con `scroll-margin-top` en cada sección.

### 13. Página 404
Agregar una página de error 404 personalizada en lugar del comportamiento por defecto de Apache/Nginx.

### 14. Tests de Humo (Smoke Tests)
Agregar tests E2E mínimos con Playwright para verificar que las secciones cargan y los CTAs principales funcionan. Solo si el equipo adopta CI/CD en el futuro. (No agregar hasta que sea necesario — ver nota en AGENTS.md.)

---

## Tabla Resumen

| # | Mejora | Prioridad | Esfuerzo | Impacto |
|---|--------|-----------|----------|---------|
| 1 | SEO y Meta Tags | Alta | Bajo | Alto |
| 2 | Accesibilidad | Alta | Medio | Alto |
| 3 | Optimización de Imágenes | Alta | Bajo | Medio |
| 4 | Links teléfono/email | Alta | Muy bajo | Medio |
| 5 | Novedades dinámicas | Media | Medio | Alto |
| 6 | Variables de entorno | Media | Bajo | Medio |
| 7 | Limpieza App.css | Media | Muy bajo | Bajo |
| 8 | Analytics | Media | Bajo | Medio |
| 9 | Favicon e iconos | Media | Bajo | Medio |
| 10 | Sección FAQ | Baja | Medio | Medio |
| 11 | Indicador carga mapa | Baja | Muy bajo | Bajo |
| 12 | Smooth scroll | Baja | Muy bajo | Bajo |
| 13 | Página 404 | Baja | Bajo | Bajo |
| 14 | Tests E2E | Baja | Alto | Medio |

---

## Orden de Implementación Sugerido

1. **Sprint 1 (rápido, sin riesgos):** Items 4, 7, 12 — cambios de pocas líneas
2. **Sprint 2 (fundaciones):** Items 1, 2, 3, 9 — SEO, a11y, performance
3. **Sprint 3 (contenido):** Items 5A, 6, 8 — novedades dinámicas y analítica
4. **Sprint 4 (mejoras UX):** Items 10, 11, 13
5. **Futuro:** Items 5C, 14 — solo si el proyecto escala

---

## Mejora de Paleta de Colores Institucional

**Estado:** Pendiente de implementación  
**Prioridad:** Alta — impacto visual y de identidad institucional  
**Esfuerzo estimado:** Medio (requiere revisión componente por componente)

### Nueva Paleta Propuesta

| Rol | Color | Hex | Uso |
|-----|-------|-----|-----|
| Primario (60%) | Azul Institucional | `#0F2C59` | Encabezados, botones principales, títulos |
| Secundario (20%) | Verde Selva Profundo | `#144A32` | Secciones destacadas, banners, submenús |
| Acento (5–10%) | Tierra Colorada | `#A84430` | CTAs críticos, bordes activos, íconos resaltados |
| Fondo | Blanco Grisáceo | `#F8F9FA` | Fondo general de secciones |
| Texto | Gris Casi Negro | `#212529` | Texto principal en modo claro |

### Paso 1 — Variables CSS (`src/index.css`)

Reemplazar el bloque `@theme` actual:

```css
/* Actual (a reemplazar) */
--color-brand-primary:   #0A13F7;  /* azul eléctrico */
--color-brand-secondary: #4F0AF7;  /* púrpura */
--color-brand-accent:    #0AA9F7;  /* cian */
--color-brand-blue:      #0A5EF7;  /* sin uso */
--color-brand-purple:    #956DAC;  /* sin uso */

/* Nueva paleta */
--color-brand-primary:   #0F2C59;  /* Azul Institucional */
--color-brand-secondary: #144A32;  /* Verde Selva */
--color-brand-accent:    #A84430;  /* Tierra Colorada */
--color-brand-bg:        #F8F9FA;  /* Fondo soporte */
--color-brand-text:      #212529;  /* Texto soporte */
```

Eliminar `brand-blue` y `brand-purple` (sin uso en componentes).

### Paso 2 — Gradientes

Los gradientes `from-brand-primary to-brand-accent` (azul profundo → ladrillo) son fuertes.  
**Recomendación:** usar `from-brand-primary to-brand-secondary` (azul → verde) como gradiente principal. Reservar el acento ladrillo para elementos puntuales sin degradado.

Archivos afectados: `Hero.tsx`, `About.tsx`, `Navbar.tsx`, `Footer.tsx`.

### Paso 3 — Modo Oscuro

El `brand-primary` nuevo (`#0F2C59`) es muy oscuro y no legible sobre fondos oscuros.  
En modo oscuro, las clases `dark:text-brand-accent` actualmente usan cian como "alivio".  
Con la nueva paleta, el acento ladrillo puede resultar demasiado agresivo en modo oscuro.

**Decisión:** Usar opacidades para suavizar los colores en modo oscuro.

Estrategia: no se agregan nuevas variables de color. En su lugar, se usan modificadores de opacidad de Tailwind sobre los mismos tokens:

| Elemento | Clase modo claro | Clase modo oscuro |
|----------|-----------------|-------------------|
| Texto primario | `text-brand-primary` | `dark:text-brand-primary/80` |
| Texto acento | `text-brand-accent` | `dark:text-brand-accent/80` |
| Fondo con tono primario | `bg-brand-primary/10` | `dark:bg-brand-primary/20` |
| Fondo con tono acento | `bg-brand-accent/10` | `dark:bg-brand-accent/15` |
| Bordes | `border-brand-primary/20` | `dark:border-brand-primary/30` |

Esto mantiene la paleta centralizada en una sola variable por token y evita añadir variables extra.

### Paso 4 — Auditoría de Uso del Acento

El acento ladrillo debe quedar en **máximo 3–4 elementos** en toda la página. Actualmente `brand-accent` se usa en ~15 lugares.

Mapeo de usos actuales de `brand-accent` a decidir:
| Uso actual | Reemplazar por |
|------------|---------------|
| `dark:text-brand-accent` (texto en dark) | `dark:text-brand-primary-light` o `dark:text-blue-300` |
| `bg-brand-accent/10` (fondos suaves) | `bg-brand-secondary/10` (verde suave) |
| Gradiente `to-brand-accent` | `to-brand-secondary` |
| **Botón CTA principal "Ver Mis Recibos"** | **Mantener `brand-accent` ladrillo** ← uso correcto |
| Borde activo en pillar cards | `brand-secondary` |

### Paso 5 — Contraste WCAG

Verificar ratio mínimo AA (4.5:1 para texto normal) en los siguientes pares:

| Texto | Fondo | Verificar |
|-------|-------|-----------|
| `#FFFFFF` sobre `#0F2C59` | Botones primarios | ✓ esperado pasar |
| `#FFFFFF` sobre `#144A32` | Botones secundarios | ✓ esperado pasar |
| `#FFFFFF` sobre `#A84430` | CTA ladrillo | verificar |
| `#212529` sobre `#F8F9FA` | Texto general | ✓ esperado pasar |

### Orden de Implementación

1. Actualizar variables en `src/index.css` (Paso 1)
2. Decidir estrategia de dark mode (Paso 3) — **requiere decisión del equipo**
3. Ajustar gradientes (Paso 2)
4. Reducir usos del acento ladrillo a los elementos clave (Paso 4)
5. Verificar contraste (Paso 5)

---

*Este plan puede actualizarse a medida que evolucionen los requisitos del proyecto.*
