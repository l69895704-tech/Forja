# Temple

App de disciplina y motivación: hábitos por área, entrenamiento con conteo de repeticiones por cámara y circuito guiado, check-in de mañana y cierre de noche, temporizador de foco, coach exigente, rachas, niveles, logros y retos semanales. Arranca con un cuestionario que arma tu plan de 90 días.

## Instalar en iPhone

**App nativa:** cada cambio en `main` arma `Temple.ipa` en una Mac de GitHub (`.github/workflows/ios.yml`) y la publica en Releases, en `ios-latest`. La app no está firmada, así que se instala firmándola con tu Apple ID desde Sideloadly o AltStore.

**Desde Safari:** abrí el link de GitHub Pages de este repositorio, tocá Compartir y elegí **Agregar a inicio**.

## Instalar en Android

Descargá `Temple.apk` de este repositorio y abrilo para instalar.

## Estructura

- `index.html`: la app completa (HTML, CSS y JavaScript en un solo archivo).
- `sw.js`, `manifest.webmanifest`, íconos: lo que hace que se instale en el iPhone y funcione sin conexión.
- `fonts/`: tipografías Inter e Inter Tight incluidas.
- `vendor/mediapipe/`: el detector de postura (MediaPipe Pose Landmarker full, licencia Apache 2.0) que cuenta repeticiones con la cámara, todo dentro del teléfono.
- `ios/`: la app nativa de iPhone (Swift), que muestra `index.html` dentro de un WKWebView con vibración nativa. El proyecto de Xcode se genera con XcodeGen a partir de `ios/project.yml`.
- `android/`: la app de Android, que muestra `index.html` dentro de un WebView. `android/build.sh` arma y firma `Temple.apk` (necesita los paquetes de Ubuntu `android-sdk-platform-23`, `aapt`, `dalvik-exchange`, `zipalign` y `apksigner`).

Los datos se guardan en el dispositivo. Al cambiar `index.html`, subí la versión en `sw.js` (`temple-v1`, `temple-v2`, …) para que los iPhone tomen la versión nueva.
