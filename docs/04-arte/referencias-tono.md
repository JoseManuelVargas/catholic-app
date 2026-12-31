---
etapa: 4
estado: borrador
fecha: 2026-12-31
depende_de: [docs/01-doctrina/fuentes.md]
---
# Referencias de tono

Cursos de catecismo en video elegidos por la dirección del proyecto. Ayudan a que los textos y conversaciones suenen naturales.

## Listas

| Lista | Canal | Videos distintos |
| --- | --- | --- |
| [1 Curso Catecismo Comunión](https://youtube.com/playlist?list=PLWdTLoIPKS4hUlBzf2IoW-1rexvSj_yiV) | FSSPX Colombia | 23 |
| [2 Curso Catecismo Comunión](https://youtube.com/playlist?list=PLWdTLoIPKS4j4kSJ7fPK5bWtCFC3oHOz1) | FSSPX Colombia | 22 |
| [Catecismo Confirmación](https://youtube.com/playlist?list=PLWdTLoIPKS4jgdraX_NGVFyo61T53GR_T) | FSSPX Colombia | 21 |
| [Catequesis para bárbaros](https://youtube.com/playlist?list=PLVkYgh9_T_OLB9lJculci3JOxXlWPlwn2) | QNTLC | 31 |
| [Curso Catecismo de la Iglesia Católica](https://youtube.com/playlist?list=PL4NUhCnTxit24M1Sv0xeM1hGyneEJI0q0) | Formación Católica | 34 |

Son 131 videos. Para M01 y la Primera Comunión, empezar por las dos primeras. La última se apoya, según su título, en el Catecismo de la Iglesia Católica, que en este proyecto es de segundo nivel.

## Para qué sirven

| Sí | No |
| --- | --- |
| Tono, ritmo y palabras que usan con los niños | Respaldar una afirmación doctrinal |
| Preguntas frecuentes y dudas de los niños | Copiar frases, ejemplos completos o guiones |
| Tipos de comparación que se entienden bien | Reproducir su voz, imagen o música |
| Orden en que presentan un tema | Cambiar el temario aprobado |

Una comparación tomada como idea se escribe de nuevo y se revisa con la sección «Errores que se deben evitar» de la ficha. Si un video dice algo distinto de las fuentes, mandan las fuentes.

## Método

La transcripción ya está hecha (2026-12-31): 129 textos salen de subtítulos automáticos y 2 del audio. Tienen palabras mal reconocidas y poca puntuación; no se revisó la calidad del conjunto.

1. Buscar en `indice.csv` los videos del tema de la lección. No leer todas las transcripciones.
2. Leer solo fragmentos.
3. Anotar abajo, con palabras propias, lo aprendido sobre el tono y el título del video.
4. Ajustar el guion y registrar el cambio en `docs/proceso.md`.

**Las transcripciones y su índice no se suben al repositorio.** Son obra de terceros y el repositorio es público. `.gitignore` excluye sus carpetas.

### Repetir la transcripción

El programa es `herramientas/transcribir.py`. Se ejecuta en un computador con Python que pueda abrir YouTube; el entorno en la nube del proyecto lo tiene bloqueado. En Windows:

```
python -m venv .venv
.venv\Scripts\activate
pip install yt-dlp
python herramientas/transcribir.py --limite 1
python herramientas/transcribir.py
pip install faster-whisper "av<19"
python herramientas/transcribir.py --whisper
```

- El primer `transcribir.py` prueba un solo video. Las dos últimas líneas solo hacen falta si quedan videos sin subtítulos.
- `av<19` evita un fallo de faster-whisper 1.2.1 con PyAV 19.1.0.
- Se puede repetir: salta lo hecho y reintenta los errores. Se detiene tras cinco errores seguidos.
- Para otras listas, cambiar `LISTAS` en el programa.

## Lo aprendido

Se buscaron los temas de M01 en las dos listas de Comunión y se leyeron fragmentos de seis lecciones: ángeles, creación, misterios principales, Trinidad, pecado original y la Iglesia. No es un estudio del curso completo.

| Qué hacen bien | Dónde | Cómo se usó |
| --- | --- | --- |
| Parten de la objeción de un niño y luego la responden | Curso 1, lecciones 4 y 5 | M01-L03 empieza con una pregunta: si la abuela hace pan, ¿también crea? |
| Fijan la diferencia entre fabricar y crear con cosas de la casa | Curso 1, lecciones 4 y 5 | Ya estaba en M01-L03; se reforzó con una prueba que no sale |
| Hacen notar que se dice «en el nombre», en singular | Curso 2, lección 4 | Primera pista de la actividad sobre la Trinidad, en M01-L04 |
| Muestran la postura de la mano y los errores frecuentes al santiguarse | Curso 2, lección 4 | Instrucción de M01-L01 |
| Cuentan el primer pecado como una amistad que se rompe | Curso 1, lecciones 4 y 5 | Relato de M01-L06 |
| Repiten la idea con preguntas de respuesta corta | Varias | Confirma el momento `memoria` y las comprobaciones |

### Lo que no se toma

- Comparar la Trinidad con un trébol, una familia o fósforos. Son explicaciones conocidas, pero pueden hacer pensar en partes de Dios o en tres dioses; la ficha de M01-L04 pide evitarlo.
- Imágenes que asustan para hablar del poder de los ángeles y demonios.
- Diálogos ampliados de Dios, porque aquí solo se narra lo que dice la Escritura.
- Explicaciones largas. Una clase admite varios minutos seguidos; el juego, una frase por toque.
