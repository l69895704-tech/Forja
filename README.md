# Temple

App de disciplina y motivación: hábitos por área, check-in de mañana y cierre de noche, temporizador de foco, coach exigente, rachas, niveles, logros y retos semanales. Arranca con un cuestionario que arma tu plan de 90 días.

## Instalar en iPhone

1. Abrí el link de GitHub Pages de este repositorio en **Safari**.
2. Tocá Compartir y elegí **Agregar a inicio**.

Se abre en pantalla completa, con su ícono, y funciona sin internet.

## Instalar en Android

Descargá `Temple.apk` de este repositorio y abrilo para instalar.

## Estructura

- `index.html`: la app completa (HTML, CSS y JavaScript en un solo archivo).
- `sw.js`, `manifest.webmanifest`, íconos: lo que hace que se instale en el iPhone y funcione sin conexión.
- `fonts/`: tipografías Inter e Inter Tight incluidas.
- `android/`: la app de Android, que muestra `index.html` dentro de un WebView. `android/build.sh` arma y firma `Temple.apk` (necesita los paquetes de Ubuntu `android-sdk-platform-23`, `aapt`, `dalvik-exchange`, `zipalign` y `apksigner`).

Los datos se guardan en el dispositivo. Al cambiar `index.html`, subí la versión en `sw.js` (`temple-v1`, `temple-v2`, …) para que los iPhone tomen la versión nueva.
