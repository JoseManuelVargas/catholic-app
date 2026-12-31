---
etapa: 4
estado: borrador
fecha: 2026-12-31
depende_de: [docs/04-arte/guiones/README.md, docs/04-arte/personajes.md]
---
# Voces

Propuesta: generar la voz una sola vez en un computador, con una herramienta de Python de licencia abierta, y guardar los audios dentro de la aplicación. El teléfono solo los reproduce: no necesita conexión y suena igual en todos.

## Cuánto hay que grabar

| Voz | Quién | Frases | Palabras |
| --- | --- | --- | --- |
| `N` | Narrador | 48 | 344 |
| `G` | San Juan Bosco | 237 | 1.617 |
| `T` | Seis santos anfitriones | 12 | 101 |
| `V` | Fórmulas y oraciones | 30 | 244 |
| **Total** | | **327** | **2.306** |

A unas 120 palabras por minuto son cerca de 19 minutos de audio. No incluye las opciones de respuesta.

## Herramientas

Consultadas el 31 de diciembre de 2026. Ninguna se ha oído ni probado todavía.

| Herramienta | Licencia | Español | Valoración |
| --- | --- | --- | --- |
| [Chatterbox](https://huggingface.co/ResembleAI/chatterbox) | MIT | Tiene versión para español latino. Imita una voz de muestra | **Primera opción para probar.** Marca cada audio con una señal que no se oye |
| [Kokoro](https://huggingface.co/hexgrad/Kokoro-82M/blob/main/VOICES.md) | Apache 2.0 | Tres voces, sin nota de calidad. Avisa que fuera del inglés el apoyo puede ser escaso | Segunda opción; es ligera |
| [Piper](https://huggingface.co/rhasspy/piper-voices/tree/main/es) | El repositorio de voces indica MIT; revisar la ficha de cada voz | Voces de México, Argentina y España | Tercera opción |
| edge-tts | El programa es libre, pero usa un servicio de Microsoft | Variado | **No usar.** Un moderador de Microsoft [advierte](https://learn.microsoft.com/en-us/answers/questions/2088770/are-opensource-edge-tts-free-for-commercial-use) que sin suscripción puede incumplir sus condiciones |
| XTTS v2 | Licencia de Coqui | Sí | **No usar** sin revisar antes su licencia, que restringe el uso comercial |

## Reglas

- La licencia del programa, del modelo y de la voz debe permitir publicar los audios con CC BY-NC-SA 4.0 y en Google Play. Se anotan las tres.
- Si se imita una voz de muestra, su dueño lo autoriza por escrito. Nunca se imita la voz de los cursos de video, de un sacerdote conocido ni de un famoso.
- No se genera una voz para Jesús, Dios Padre, la Virgen ni los ángeles. El narrador cuenta lo que dijeron.
- Los santos guías y anfitriones sí tienen voz. Es una interpretación: no se presenta como su voz real ni se imitan grabaciones.
- Propuesta: las oraciones y fórmulas (`V`) las graba una persona, por ejemplo un catequista. Son pocas y piden naturalidad.
- La zona de padres informa que hay voces generadas por computador.
- Una persona escucha todos los audios antes de aceptarlos. Se revisan nombres propios, acentos, pausas y tono.

## Formato

| Dato | Valor |
| --- | --- |
| Nombre | Clave de la frase: `M01-L03-G07` |
| Original | WAV, un canal, 24 kHz o más. Se guarda fuera del repositorio |
| En la aplicación | Opus u otro formato comprimido; se decide en la etapa 6 |
| Volumen | Igual en todas las voces; la música baja mientras alguien habla |
| Silencio | 0,2 s al inicio y 0,4 s al final |
| Ritmo | Pausado. Narrador, unas 120 palabras por minuto |

## Prueba propuesta

1. Generar diez frases de M01-L01 con las dos primeras herramientas.
2. La dirección elige una voz para cada personaje (P09).
3. En la etapa 5, comprobar que los niños la entienden sin leer.

El programa que genera los audios será una tarea de la etapa 7. Leerá los guiones para que corregir una frase solo exija generar esa frase.
