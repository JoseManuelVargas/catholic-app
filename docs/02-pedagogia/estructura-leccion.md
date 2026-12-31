---
etapa: 2
estado: aprobado
fecha: 2026-12-31
depende_de: [docs/02-pedagogia/metodologia.md]
---
# Estructura de una lección

Toda lección de N1 tiene ocho momentos, siempre en este orden, y dura entre 8 y 12 minutos. El niño puede salir en cualquier momento y continuar donde quedó.

| Orden | Momento | Clave | Duración | Qué ocurre |
| --- | --- | --- | --- | --- |
| 1 | Repaso | `repaso` | 1 min | Dos o tres preguntas de lecciones anteriores, con pistas |
| 2 | Relato | `relato` | 2 a 3 min | Historia narrada, con pequeñas acciones que no cambian los hechos |
| 3 | Descubrimiento | `descubrimiento` | 2 min | Una actividad muestra la idea central |
| 4 | Práctica | `practica` | 2 min | El niño usa lo aprendido en casos nuevos |
| 5 | Memoria | `memoria` | 1 min | Pregunta y respuesta: escuchar, completar y decir |
| 6 | Vida | `vida` | 1 min | Una situación cotidiana en la que elige qué hacer |
| 7 | Oración | `oracion` | 30 a 60 s | Pausa tranquila para rezar |
| 8 | Cierre | `cierre` | 30 s | Resume la idea y propone el gesto en familia |

## Reglas por momento

- **Repaso:** en `M01-L01` se cambia por una bienvenida, porque no hay nada anterior.
- **Relato:** la narración sigue la Escritura. No se añaden diálogos a Jesús, a Dios Padre ni a la Virgen. El santo guía o anfitrión puede comentar, con las reglas de `docs/04-arte/personajes.md` (D44, D48).
- **Descubrimiento y práctica:** entre las dos cubren todos los objetivos de la ficha.
- **Memoria:** la respuesta aparece completa, luego con huecos y al final sin texto. Decirla en voz alta es voluntario; el juego no graba ni evalúa la voz.
- **Vida:** las opciones son creíbles. Una mala elección muestra su consecuencia con calma y permite elegir de nuevo.
- **Oración:** no tiene puntos, tiempo ni respuesta correcta. El niño avanza cuando quiere y no se registra si rezó.
- **Cierre:** no lleva de forma automática a otra lección.

## Estados de una lección

| Estado | Condición |
| --- | --- |
| `disponible` | La anterior está terminada, o es la primera |
| `en_curso` | Empezó y no llegó al cierre |
| `terminada` | Llegó al cierre |
| `dominada` | Demostró cada objetivo sin ayuda en la lección y lo recordó en un repaso de otro día |

Para avanzar basta con terminar. El dominio nunca bloquea el camino.

## Repaso espaciado

Cada objetivo vuelve en los repasos al menos 1, 3, 7 y 21 días después. Si falla, vuelve al primer intervalo. Los días son un punto de partida para ajustar en las pruebas. El repaso aparece al entrar; no se envían avisos al niño.
