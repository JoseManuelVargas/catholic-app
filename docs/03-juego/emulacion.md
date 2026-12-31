---
etapa: 4
estado: borrador
fecha: 2026-12-31
depende_de: [docs/03-juego/pantallas.md, docs/03-juego/mecanicas.md, docs/03-juego/escenas-vivas.md, docs/04-arte/guiones/README.md, docs/04-arte/personajes.md]
---
# Emulación jugable en HTML

`muestras/emulacion/` permite jugar M01 completo en un navegador, con dibujos sencillos. Sirve para que la dirección valide el recorrido antes de la etapa 5 (D50). Es una referencia de diseño: el código del juego se escribe aparte, en la etapa 7.

## Cómo abrirla

Descargar la carpeta completa y abrir `index.html`. No necesita internet ni instalación.

- **Jugar:** el recorrido real, con las lecciones cerradas hasta terminar la anterior.
- **Revisar, todo abierto:** todas las lecciones disponibles.

Para evaluar rápido, en los dos modos:

- **Saltar** pasa a la siguiente actividad o momento sin completarlo. No guarda resultado de lo saltado.
- **Ir a…**, en el mapa y en la pausa, abre cualquier actividad de cualquier lección.

Son ayudas de la emulación y no forman parte del juego.

## Qué incluye

- Las pantallas S01 a S11 y las seis lecciones con sus ocho momentos.
- Las seis escenas vivas, con siete toques cada una y toque libre al final.
- Las 18 actividades y las nueve mecánicas, con pista, ejemplo y respuesta.
- Los textos de los guiones, sin cambios, y los santos anfitriones.
- El cierre del módulo, con una pregunta por lección.

## Archivos

| Archivo | Contenido |
| --- | --- |
| `datos.js` | Textos de los guiones y contenido de cada actividad |
| `dibujos.js` | Personajes, escenas, estampas e iconos en SVG |
| `juego.js` | Pantallas, momentos, mecánicas, ayuda, voz y sonido |
| `estilos.css` | Aspecto y adaptación al tamaño de pantalla |

Si cambia un guion, hay que cambiar también `datos.js`. La estructura de `datos.js` es un punto de partida para `formato-contenido.md`, en la etapa 6.

## Qué es provisional

- El arte: el definitivo tendrá aspecto 3D de talla policromada (D46, D47).
- La voz es la del navegador y cambia según el equipo. Los sonidos son tonos simples.
- Frases cortas de enlace que no están en los guiones, como «Casi. Mira la otra respuesta» o «Toca donde brilla el círculo». Si se aprueban, pasan a los guiones.
- El peregrino tiene cuatro formas de pelo y no lleva mochila.
- No están los repasos de otros días ni el estado `dominada`.
- En vertical, la escena se ve por partes y se desplaza al punto de toque. El diseño del juego es horizontal.

## Comprobado

El 31 de diciembre de 2026, con un recorrido automático en Chromium: las seis lecciones de principio a fin en teléfono vertical (390 × 780), teléfono horizontal (844 × 390) y computador (1280 × 800), con aciertos y con errores, sin fallos. No se ha probado con niños, en un teléfono real ni con la voz encendida.

## Qué validar

1. ¿Se entiende qué hacer en cada momento sin explicación?
2. ¿El orden y la duración de la lección son adecuados?
3. ¿Los toques de la escena cuentan bien la historia?
4. ¿Las actividades enseñan, o alguna sobra o confunde?
5. ¿Los santos y lo sagrado se muestran con respeto?
6. ¿Falta alguna pantalla?

Las respuestas se registran en `docs/proceso.md`.
