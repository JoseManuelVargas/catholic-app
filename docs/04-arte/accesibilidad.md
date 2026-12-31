---
etapa: 4
estado: borrador
fecha: 2026-12-31
depende_de: [docs/03-juego/mecanicas.md, docs/03-juego/pantallas.md, docs/04-arte/guia-visual.md]
---
# Accesibilidad

El juego debe poder completarse sin oír, sin leer con soltura, sin distinguir colores y sin mover el dedo con precisión.

## Reglas comprobables

| Área | Regla |
| --- | --- |
| Toque | Zona de al menos 64 dp, con 8 dp de separación. Android [pide 48 dp como mínimo](https://developer.android.com/guide/topics/ui/accessibility/apps) |
| Contraste | Texto pequeño, al menos 4,5 a 1. Texto grande e iconos, al menos 3 a 1 |
| Color | Nunca es la única señal: se añade forma, icono, texto o sonido |
| Arrastrar | Siempre existe la alternativa de tocar el elemento y tocar el destino |
| Trazar | Se acepta un trazo aproximado. Alternativa: tocar los puntos en orden |
| Tiempo | Nada tiene límite de tiempo. Las frases se pueden repetir sin límite |
| Texto | Todo lo que se oye se lee en pantalla. Crece hasta 200 % sin cortarse |
| Lector de pantalla | Cada elemento tocable tiene nombre y acción. El orden sigue el del relato |
| Movimiento | Con las animaciones reducidas del sistema, el elemento cambia de línea a color sin moverse |
| Destellos | Ninguno parpadea más de tres veces por segundo |
| Sonido | Voz, música y efectos se ajustan por separado. Los sonidos importantes tienen equivalente visual |
| Orientación | Se puede girar el teléfono 180 grados |

## Modos de lectura

| Modo | Para quién | Qué cambia |
| --- | --- | --- |
| Con voz | Quien empieza a leer. Es el modo inicial | Todo se oye; la palabra que suena se resalta |
| Leo solo | Quien ya lee | Solo se oyen el narrador y las oraciones; el altavoz lee lo demás |

## Descripción de las escenas

Cada elemento `E` de un guion ya trae la columna «Qué ocurre». Ese texto es la base de la descripción para el lector de pantalla. Para Jesús, la Virgen y los santos la descripción nombra a la persona, no el dibujo: «Jesús se acerca al agua».

## Casos que se prueban

- [ ] M01-L01 completa sin sonido.
- [ ] M01-L01 completa con TalkBack.
- [ ] M01-L01 completa solo con toques, sin arrastrar.
- [ ] Todas las pantallas en escala de grises.
- [ ] Texto al 200 % en un teléfono pequeño.
- [ ] Animaciones reducidas.
