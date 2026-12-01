# DUNE — Arrakis

Experiencia web cinematográfica de aficionados, en español e inglés. Recorre doce capítulos sobre el universo de *Dune*, con escenas procedurales, audio sintetizado y un archivo de descubrimientos. Las fichas distinguen el canon literario, el cinematográfico y las interpretaciones visuales.

## Desarrollo

Se recomienda Node.js 24. Para las pruebas hace falta Chromium. La compilación descarga las tipografías de Google Fonts.

    npm ci
    npm run dev

Abre http://localhost:3000/es o http://localhost:3000/en. El índice enlaza cada capítulo con un fragmento de URL. La ruta /archive abre el archivo en el idioma preferido. Configura **NEXT_PUBLIC_SITE_URL** con la URL pública de producción antes de compilar para publicar los canonical, el sitemap y las tarjetas sociales con el dominio correcto.

## Comprobaciones

    npm run check
    npx playwright install chromium
    npm run test:e2e

Las pruebas sirven el build en el puerto 3100. **PLAYWRIGHT_CHROMIUM_EXECUTABLE** permite usar un Chromium instalado y **DUNE_TEST_URL** permite apuntar a un servidor existente. Para QA visual, recorre los doce capítulos en un escritorio alto, una ventana baja y un móvil. Prueba el cambio de planeta, el visor técnico, la visión de especia, los diálogos y el archivo. Repite el recorrido con la preferencia del sistema de movimiento reducido o la opción de efectos reducidos para comprobar la lectura y las imágenes de respaldo.

## Organización

- **src/app** y **src/i18n** contienen las rutas, los metadatos y la interfaz traducida. **src/content** reúne los textos, sus niveles de spoilers y las atribuciones.
- **src/components/sections** presenta los doce capítulos. **src/config/sections.ts** define su orden y la escena asociada a cada uno.
- **src/components/experience** conecta el scroll, las preferencias, el audio y los descubrimientos con las escenas de **src/three**. WebGL es opcional y el sonido requiere una acción del visitante.
- El archivo guarda sus descubrimientos en localStorage y permite abrir todos los registros desde su propia ruta.
- Las fotografías de Commons están en **public/images/commons** y sus créditos completos aparecen al final del recorrido. Las imágenes de las películas, en **public/images/film**, enlazan a su fuente al pie de cada imagen. La tarjeta social deriva de la fotografía **liwa-dunes-1**, con la misma atribución.

## Fotogramas de la galería

Con el servidor de desarrollo activo y Chromium instalado, ejecuta:

    npm run assets:stills
    npm run assets:stills -- still-worm still-finale

El script captura el canvas de las escenas propias, escribe variantes AVIF y WebP en **public/images/stills** y actualiza su catálogo. **DUNE_CAPTURE_URL** cambia el servidor de desarrollo y **DUNE_SOFTWARE_WEBGL=1** habilita SwiftShader para entornos sin GPU. Las fotografías de Commons se gestionan con **npm run assets:commons**.
