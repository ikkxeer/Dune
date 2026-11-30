# DUNE — Arrakis · experiencia web cinematográfica (fan-made, no oficial)

Experiencia web inmersiva sobre el universo de *Dune* inspirada en la estética de las películas de Denis Villeneuve:
un desierto 3D procedural, planetas, un gusano de arena que emerge con el scroll, el archivo técnico imperial,
las Grandes Casas, personajes, películas, cronología, galería y un final «de película».

> **Proyecto no oficial.** Sin ánimo de lucro y sin afiliación con Legendary Pictures, Warner Bros., Herbert Properties LLC
> ni ningún titular de derechos de *Dune*. Todos los nombres y marcas pertenecen a sus propietarios.
> No se reproduce la banda sonora ni fotogramas de las películas.

---

## Arranque rápido

Requisitos: Node ≥ 20.9.

```bash
npm install
npm run dev          # http://localhost:3000  (redirige a /es o /en según el idioma del navegador)
```

```bash
npm run check        # eslint + tsc + next build
npm start            # sirve el build de producción
npm run test:e2e     # pruebas de humo con Playwright (ver «Pruebas»)
```

| Script | Qué hace |
| --- | --- |
| `npm run dev` / `build` / `start` | Next.js 16 (Turbopack) |
| `npm run lint` / `typecheck` | ESLint y TypeScript estricto |
| `npm run audit:content` | Comprueba longitudes y coherencia del contenido bilingüe y de los *hotspots* 3D |
| `npm run assets:commons` | Descarga y procesa las fotografías de Wikimedia Commons (verifica licencias) → `public/images/commons` + `src/content/generated/commons.ts` |
| `npm run assets:stills` | Captura fotogramas **originales** de las propias escenas 3D → `public/images/stills` + `src/content/generated/stills.ts` |

## Arquitectura

```
src/
  app/                 Rutas App Router: [lang]/ (home, archive, 404, error), sitemap, robots, manifest, icono
  proxy.ts             Redirección de «/» y «/archive» al idioma del visitante (cookie + Accept-Language)
  components/
    experience/        Boot, ScrollOrchestrator, Loader, AudioDirector, Cursor, Toasts, Experience
    nav/               Header, Menu a pantalla completa, ProgressRail, SoundControl
    sections/          Una sección por capítulo (Hero … Finale) + CharacterDossier
    ui/                Wordmark propio, Photo (AVIF/WebP), Sigil, RichText, SpoilerGate, AnchorButton…
  three/
    SceneCanvas.tsx    ÚNICO canvas WebGL persistente (fixed) — se duerme sobre secciones opacas
    Director.tsx       Precompilado de shaders durante la carga, encuadre, tone mapping
    scenes/            desert/ (hero, gusano, final) · space/ (planetas y mapa imperial) · tech/ · spice/
    models/            Geometría procedural: ornitóptero, cosechadora, carryall, destiltraje, crysknife…
    effects/           PostFX (bloom, AgX, grade, calor), Veil (transiciones por shader)
  shaders/             GLSL: ruido, terreno, cielo, gusano, partículas
  services/            audio/ (Web Audio sintetizado), quality (perfiles), scroller (Lenis)
  stores/              Zustand: experience (UI), settings (persistente), loading, runtime (estado mutable sin renders)
  content/             Todo el contenido en ES/EN (`L<T>`), tipado; `bundle.ts` lo localiza en el servidor
  i18n/                Diccionario de interfaz y negociación de idioma
scripts/               Pipelines de assets y auditoría de contenido
tests/e2e/             Pruebas Playwright
```

### Cómo se comunican las escenas

* Hay **un solo `<Canvas>`**. Cada escena (`desert`, `space`, `tech`, `spice`) vive en un grupo que solo se renderiza cuando es la activa
  (`useSceneVisible`). Sobre las secciones opacas (personajes, casas, películas, cronología, galería) el `frameloop` pasa a `never`.
* `ScrollOrchestrator` convierte la posición de scroll en estado: progreso por escena, escena activa y *veil* de transición.
  Es **función pura del scroll**, por lo que todo funciona igual al retroceder.
* `stores/runtime.ts` es estado mutable no reactivo (progreso, puntero, anclas proyectadas) que escribe el DOM/GSAP y lee `useFrame`.
  Las anclas (`runtime.anchors`) permiten que botones DOM sigan puntos 3D (marcadores del globo, *hotspots* técnicos).
* Los saltos de escena se ocultan con `Veil`, un shader a pantalla completa con cinco estilos: inmersión en arena,
  tormenta, disolución en especia, sombra y pliegue espacial.

### Contenido y fidelidad

* Cada pieza de información lleva su **canon** (`novel`, `film`, `both`, `interpretation`) y un **nivel de spoiler** (0–3).
  El selector «Hasta dónde has llegado» (menú, personajes, casas, cronología) oculta —sin renderizarlo en el DOM— lo que supere ese nivel.
* Las visualizaciones conceptuales (modelos 3D, emblemas, posición de marcadores en Arrakis) están marcadas como **interpretación**.
* Las fichas de personajes enlazan a fotografías con licencia libre de los **intérpretes** (Wikimedia Commons); autoría y licencia
  aparecen junto a cada imagen y en los créditos del epílogo.
* Los «fotogramas» de la sección de películas son fotografías de las **localizaciones reales** del rodaje, no imágenes de las películas.

### Sonido

Todo el audio se sintetiza en tiempo real con Web Audio (viento, arena, subgraves, mecánica, ambientes por planeta).
No hay ficheros de audio ni material con derechos. **Empieza desactivado** y solo suena tras pulsar el control de sonido.

## Rendimiento y calidad adaptable

Presupuesto: ≈ 60 FPS en escritorio medio-alto, estable en móvil.

* `services/quality.ts` define tres perfiles (`high`/`medium`/`low`): resolución del terreno, partículas, segmentos del gusano,
  postprocesado, calor atmosférico y bloom. Se elige por heurística (núcleos, memoria, `pointer: coarse`, `saveData`).
* `PerformanceMonitor` ajusta el DPR en vivo y baja de perfil si el rendimiento no se sostiene.
* Terreno procedural con mapa de alturas, instancias para figuras y dientes del gusano, materiales compartidos y liberación de
  geometrías/materiales/texturas al desmontar. El canvas se carga en un *chunk* aparte (`dynamic`, sin SSR).
* Durante la pantalla de carga se **precompilan todos los shaders** (`compileAsync`) para evitar tirones al primer uso.
* `prefers-reduced-motion` y el interruptor «Efectos visuales» desactivan Lenis, animaciones de scroll y reducen partículas/calor.
* Sin WebGL 2: se muestran fotografías graduadas como fondo y todo el contenido sigue disponible (`FallbackBackdrop`).

Comprobación real: en un equipo con GPU, abre DevTools → Performance, o usa `?capture=1` para exponer `window.__dune`
(`runtime`, `useExperience`) y observar el estado en vivo.

## Accesibilidad

HTML semántico (`main`, secciones etiquetadas, listas), enlace «saltar al contenido», foco visible, menú y diálogos con
trampa de foco y `Escape`, `aria-live` para el indicador de capítulo, textos alternativos en toda imagen, contraste AA en el
texto principal, vídeo de YouTube solo bajo demanda y nunca automático, y controles de sonido, efectos y spoilers accesibles por teclado.

## Secretos

Ocho registros ocultos desbloquean fichas del *Archivum Imperialis* (`/es/archive`, `/en/archive`). No hay nada bloqueado
para siempre: el archivo incluye un botón «Romper todos los sellos». Las pistas están en `src/i18n/ui.ts → secrets.hints`.

## Pruebas

```bash
# usa un Chromium ya instalado, o `npx playwright install chromium`
CHROMIUM_PATH=/ruta/a/chromium npm run test:e2e
```

Las pruebas arrancan el build de producción en el puerto 3100 y comprueban: hero sin errores de consola, contenido indexable
en ES/EN, menú, archivo, 404 personalizado, `robots.txt` y `sitemap.xml`.

## Despliegue

**Vercel (recomendado):** importa el repositorio, framework *Next.js*, sin variables obligatorias.
Define `NEXT_PUBLIC_SITE_URL` con el dominio final (canonical, Open Graph, sitemap).

**Node / Docker / VPS:**

```bash
npm ci
npm run build
NEXT_PUBLIC_SITE_URL=https://tu-dominio.example PORT=3000 npm start
```

Las rutas `/es` y `/en` se generan estáticamente; `proxy.ts` redirige las rutas sin idioma. Los ficheros de `/images` se sirven
con caché inmutable de un año (ver `next.config.ts`). Las cabeceras de seguridad básicas están configuradas.

## Cómo ampliar

* **Añadir un personaje / casa / evento:** edita el fichero correspondiente en `src/content/` (tipos en `types.ts`),
  ejecuta `npm run audit:content`. Los textos van siempre en `{ es, en }`.
* **Añadir una escena 3D:** crea un grupo en `src/three/scenes/<nombre>/`, regístralo en `three/registry.ts`
  (`SCENE_GROUPS`), mézclalo en `SceneCanvas.tsx` y declara su `scene` en `config/sections.ts`.
* **Añadir una sección:** componente en `components/sections/`, entrada en `config/sections.ts`, textos en `i18n/ui.ts`,
  y colócala en `Experience.tsx` con `data-section="<id>"`.
* **Cambiar los emblemas:** `components/ui/Sigil.tsx`.

## Limitaciones documentadas

* **Modelos procedurales:** ornitóptero, cosechadora, destiltraje, escudo, crysknife, martilleador y la maqueta de navegación están
  generados por código (no hay GLB externos). Son interpretaciones conceptuales, rotuladas como tales. Sustituirlos por GLB con
  Meshopt/KTX2 es directo: cada modelo es un `BufferGeometry` consumido en `TechScene.tsx`.
* **Coordenadas de Arrakis:** las novelas no las fijan; los marcadores del globo son esquemáticos y así se indica en la interfaz.
* **Tráileres:** los identificadores de YouTube de `content/films.ts` provienen de canales oficiales de Warner Bros. y se cargan
  bajo demanda desde `youtube-nocookie.com`. Conviene revisarlos antes de publicar si Warner retira o reemplaza un vídeo.
* **Fotogramas originales:** `public/images/stills` se genera con `npm run assets:stills` (requiere un navegador con WebGL).
  Si el directorio está vacío, la galería simplemente omite esos elementos.
* **Rendimiento medido:** el desarrollo se verificó con WebGL por software (SwiftShader), válido para comprobar corrección visual
  pero no para cifras de FPS; mide en hardware real antes de publicar.

## Créditos

Novelas de Frank Herbert; películas de Denis Villeneuve (Legendary / Warner Bros.). Fotografías: Wikimedia Commons, con autoría
y licencia indicadas en el epílogo y junto a cada imagen. Tipografías: Syncopate, Cormorant Garamond, Manrope e IBM Plex Mono
(Google Fonts, SIL OFL). Bibliotecas: Next.js, React, three.js, React Three Fiber, drei, postprocessing, GSAP, Lenis, Zustand, Tailwind CSS.
