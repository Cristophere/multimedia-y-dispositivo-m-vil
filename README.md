# Estudio Multimedia · Documentación UT3

Cristopher García · 8 de diciembre de 2026

Práctica final de la UT3 del módulo 0489 Programación Multimedia y Dispositivos Móviles (CFGS DAM, 2.º curso). Aplicación móvil en React Native + Expo SDK 58 (JavaScript) que integra imágenes, audio, vídeo y animaciones.

## 1. Entorno y versiones

La app usa Expo SDK 58 con expo-router y está escrita en JavaScript.

| Elemento | Versión | Para qué se usa |
| --- | --- | --- |
| expo | 58.1.1 | SDK de Expo |
| react-native | 0.88.1 | Framework de la app |
| react | 19.3.0 | Componentes, props y estado |
| expo-router | 58.0.34 | Punto de entrada (`src/app/_layout.js` e `index.js`) |
| expo-image-picker | 58.0.10 | Galería y cámara (F1) |
| expo-image-manipulator | 58.0.16 | Redimensionar, recortar y convertir (F2) |
| expo-file-system | 58.0.16 | Tamaño de los archivos en KB (F1, F2) |
| expo-audio | 58.0.12 | Grabar y reproducir notas de voz (F3) |
| expo-video | 58.0.14 | Vídeo local, remoto y HLS (F4) |
| expo-asset | 58.0.21 | Incluir el vídeo local en la app (F4) |
| react-native-safe-area-context | 5.11.1 | Respetar la barra de estado y la cámara del móvil |
| Animated (React Native) | incluido | Animaciones (F5) |

Equipo de desarrollo: PC con Windows, Visual Studio Code, Android Studio (emulador) y Node.js.

## 2. Cómo ejecutar la app

Los comandos se ejecutan en la carpeta del proyecto, `C:\Users\cr2ga\Progr. dispositivo movil\Unidad3`.

1. Instalar las dependencias: `npm install`
2. Arrancar Expo: `npx expo start`
3. Emulador Android: abrir el emulador desde Android Studio (Device Manager) y pulsar `a` en la terminal de Expo.
4. Móvil físico: instalar Expo Go y escanear el código QR. Si el móvil no está en la misma red que el PC: `npx expo start --go --tunnel`.

Para grabar audio en el emulador hay que activar en ⋯ → Microphone la opción «Virtual microphone uses host audio input».

## 3. Expo Go y development build

La app se ha desarrollado y probado con Expo Go, porque en el SDK 58 todas las librerías que usa ya vienen incluidas en Expo Go.

| Entorno | Qué es | Uso en esta práctica |
| --- | --- | --- |
| Expo Go | App ya compilada que incluye los módulos de Expo y carga el código JavaScript sin compilar nada | Desarrollo y pruebas, en el emulador y en el móvil |
| Development build | La app compilada con su propio código nativo (`npx expo run:android`) | No hace falta. Sería necesaria para usar textos de permisos propios o librerías que no están en Expo Go |
| Emulador Android | Móvil virtual de Android Studio | Galería, procesado, vídeo y animaciones. La cámara es simulada y el micrófono necesita la entrada de audio del PC |
| Dispositivo físico | Móvil real con Expo Go | Cámara y micrófono reales, sonido y rendimiento |

## 4. Funcionalidades y estructura

La app tiene cuatro pestañas (Imágenes, Procesar, Audio y Vídeo), y las animaciones de F5 están dentro de Procesar y Audio.

| | Funcionalidad | CA | Qué hace la app |
| --- | --- | --- | --- |
| F1 | Imágenes | b, e | Elige una imagen de la galería o hace una foto, pidiendo permiso. Muestra una ficha con resolución, tipo, tamaño en KB y origen. |
| F2 | Procesar | c, d | Redimensiona a 800 px y convierte a JPEG, PNG o WebP, o recorta un cuadrado centrado. Muestra la resolución y el tamaño de cada resultado. |
| F3 | Audio | b, e, g | Graba notas de voz, las guarda en una lista (duración) y las reproduce. Muestra el estado de grabación y de reproducción. |
| F4 | Vídeo | e, g | Reproduce vídeo local, remoto y HLS con controles propios (−10 s, Reproducir/Pausa, +10 s), estado y tiempo. Muestra un error con Reintentar si el vídeo no carga. |
| F5 | Animaciones | f | La imagen procesada aparece con fundido y escala (300 ms). Un punto rojo late mientras se graba audio y se para al detener la grabación. Las dos se detienen al salir de la pantalla. |

| Archivo | Contenido |
| --- | --- |
| `src/app/_layout.js` | Layout raíz de expo-router |
| `src/app/index.js` | Pantalla principal con la barra de pestañas |
| `src/pantallas/iamgenes.js` | F1 |
| `src/pantallas/procesar.js` | F2 |
| `src/pantallas/audio.js` | F3 |
| `src/pantallas/video.js` | F4 |
| `src/animaciones.js` | F5: `AparecerConEscala` y `PuntoLatido` |
| `src/ui.js` | Componentes reutilizables: Boton, Tarjeta, Mensaje, Opciones |
| `src/archivo.js` | `tamanoEnKB`, tamaño de un archivo |
| `assets/video/local.mp4` | Vídeo local |

## 5. Permisos y justificación

La app solo pide los permisos que necesita, y en el momento en que se usan.

| Permiso | Cuándo se pide | Por qué | Si se deniega |
| --- | --- | --- | --- |
| Galería (fotos) | Al pulsar Galería (F1) | Elegir una imagen existente | Mensaje con Reintentar; si está bloqueado, botón para ir a Ajustes |
| Cámara | Al pulsar Cámara (F1) | Hacer una foto | Igual que la galería |
| Micrófono | Al entrar en Audio (F3) | Grabar notas de voz | El botón Grabar queda desactivado y se explica por qué, con Reintentar |
| Internet | Automático en Android | Vídeo remoto y HLS (F4) | Sin conexión, error del vídeo con Reintentar |

## 6. Gestión de errores

Los errores se muestran en pantalla con un mensaje claro y, cuando tiene sentido, un botón Reintentar.

| Caso | Cómo lo gestiona la app |
| --- | --- |
| Permiso denegado | Mensaje en pantalla y Reintentar; si el permiso está bloqueado, botón para ir a Ajustes. En Audio, Grabar queda desactivado |
| Selector cancelado | No es un error: no pasa nada y se mantiene «Ninguna imagen seleccionada» |
| Recurso inexistente | Vídeo con URL que no existe: el reproductor pasa a estado `error` y aparece el mensaje con Reintentar |
| Operación fallida | Cada `await` está dentro de un `try/catch` (galería, cámara, procesar, grabar, reproducir) y muestra un mensaje |
| Pulsar Grabar dos veces | Se ignora: si ya está grabando no hace nada y el botón está desactivado |
| Procesar sin imagen | La pestaña Procesar avisa de que primero hay que elegir una imagen |

## 7. Pruebas

Emulador: (modelo y versión de Android) · Dispositivo: (modelo del móvil, con Expo Go). Leyenda: ✅ funciona · ⚠️ funciona con matices · ❌ falla. Las casillas vacías son pruebas pendientes.

| # | Caso | Resultado esperado | Emulador | Dispositivo | Observaciones |
| --- | --- | --- | --- | --- | --- |
| 1 | Elegir imagen de la galería | Se muestra la imagen y su ficha | ✅ | | |
| 2 | Cancelar la galería sin elegir | No pasa nada | ✅ | | |
| 3 | Hacer una foto | Ficha con origen «cámara» | ✅ | | Cámara simulada en el emulador |
| 4 | Denegar el permiso de cámara | Mensaje con Reintentar | ✅ | | |
| 5 | Procesar a JPEG, PNG y WebP | Imagen de 800 px de ancho y su tamaño en KB | ✅ | | |
| 6 | Recortar cuadrado | Imagen cuadrada (lado = lado corto del original) | ✅ | | 1440 × 1440 a partir de 1440 × 1920 |
| 7 | Procesar sin imagen elegida | Aviso «Primero elige una imagen» | | | |
| 8 | Grabar una nota y detener | Contador y nota nueva en la lista | | | |
| 9 | Denegar el micrófono | Grabar desactivado y mensaje | | | |
| 10 | Reproducir, pausar y volver a reproducir | El estado cambia y se ve el tiempo | | | |
| 11 | Cambiar de pestaña y volver a Audio | Las notas siguen en la lista | | | |
| 12 | Vídeo local | Se reproduce con los controles propios | ✅ | | Vídeo vertical de 53 s |
| 13 | Vídeo remoto (MP4) | Se reproduce | | | Necesita internet |
| 14 | Vídeo HLS | Se reproduce el streaming | ✅ | | Big Buck Bunny, unos 10 min |
| 15 | URL rota | Error con Reintentar | ✅ | | |
| 16 | −10 s, +10 s, Pausa | Funcionan y el tiempo cambia | | | |
| 17 | Imagen procesada animada | Aparece con fundido y escala | | | |
| 18 | Punto rojo al grabar | Late al grabar y se para al detener | | | |
| 19 | Cambiar de pestaña a mitad de una animación | Sin avisos ni errores | | | |

## 8. Comparación de formatos

WebP es el formato más ligero: 4 KB, frente a 11 KB en JPEG y 13 KB en PNG, con la misma resolución. Datos obtenidos con la pestaña Procesar a partir de una imagen de 1440 × 1920 px y 63 KB.

| Resultado | Resolución | Tamaño | Respecto al original |
| --- | --- | --- | --- |
| Original | 1440 × 1920 px | 63 KB | — |
| JPEG (calidad 0.8) | 800 × 1066 px | 11 KB | −83 % |
| PNG | 800 × 1066 px | 13 KB | −79 % |
| WebP (calidad 0.8) | 800 × 1066 px | 4 KB | −94 % |
| PNG recortado | 1440 × 1440 px | 22 KB | −65 % |

- Redimensionar es lo que más reduce el tamaño: de 1440 a 800 px de ancho hay unas 3 veces menos píxeles.
- WebP da el archivo más pequeño con buena calidad, así que es el formato elegido para fotos que se envían por la red.
- JPEG es el más compatible para fotos.
- PNG no tiene pérdida: conviene para iconos, capturas o imágenes con transparencia. En fotos normalmente pesa más que JPEG.

## 9. Limitaciones conocidas

- Las notas de voz y las imágenes procesadas solo se guardan mientras la app está abierta: al cerrarla, la lista se pierde.
- El vídeo remoto y el HLS necesitan internet y dependen de servidores de terceros que pueden dejar de estar disponibles. El primer enlace remoto que se usó (Google) dejó de funcionar y hubo que cambiarlo.
- El vídeo local es vertical y el reproductor es horizontal (16:9), así que se ve con bandas negras a los lados.
- En el emulador la cámara es simulada, y el micrófono solo funciona si se activa la entrada de audio del PC.
- Con Expo Go, el audio y el vídeo solo se reproducen con la app en primer plano, y los textos de los permisos son los de Expo Go.
- El recorte cuadrado usa las medidas que da el selector de imágenes; en alguna foto girada por la orientación EXIF podría fallar, y entonces se muestra el mensaje de error.
- La app no está pensada para la versión web.

## 10. Fuentes, licencias

| Recurso | Origen | Licencia |
| --- | --- | --- |
| Vídeo local (`assets/video/local.mp4`) | Vídeo propio de YouTube, reducido a 540 × 960 px | Creación propia |
| Vídeo remoto | Fragmento de 10 s de *Big Buck Bunny* (Blender Foundation), de [test-videos.co.uk](https://test-videos.co.uk) | CC BY 3.0 |
| Stream HLS | *Big Buck Bunny* (Blender Foundation), stream de pruebas de [Mux](https://test-streams.mux.dev) | CC BY 3.0 |
| Iconos de la app | Plantilla de `create-expo-app` | MIT |


