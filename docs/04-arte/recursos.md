---
etapa: 4
estado: borrador
fecha: 2026-12-31
depende_de: [docs/04-arte/guia-visual.md, docs/04-arte/guiones/README.md, docs/04-arte/personajes.md]
---
# Recursos multimedia de M01

Lista de todo lo que hay que producir para la primera versión. El detalle de cada escena está en su guion; aquí se cuenta, se nombra y se registran los derechos.

## Nombres de archivo

`<lección>-<clave>-<estado>`, por ejemplo `M01-L03-E05-dormido` y `M01-L03-E05-despierto`. Lo compartido usa `COM-`, como `COM-san-juan-bosco-saluda`.

## Escenas vivas

| Lección | Fondo | Elementos `E` | Actividades que piden dibujos propios |
| --- | --- | --- | --- |
| M01-L01 | Casa de Antioquía, de noche y de día | 7 | A02: avatar de espaldas y tres mapas de trazo |
| M01-L02 | Muro con el fresco de los Apóstoles | 7 | A01: mapa en 4 piezas. A02: 12 piedras. A03: 3 destinos |
| M01-L03 | Muro con el fresco de la creación | 7 | A01: 6 objetos. A02: 4 piedras. A03: 10 fichas |
| M01-L04 | Muro con el fresco del Jordán | 7 | A02: 3 piezas de texto |
| M01-L05 | Muro con el fresco de Tobías | 7 | A01: ángel, niño y perro. A02: mapa con 4 paradas. A03: 3 escenas |
| M01-L06 | Muro con el fresco del paraíso | 7 | A01: lámpara y 3 opciones. A02: 5 escenas. A03: camino con 4 paradas |

Cada elemento necesita versión dormida, versión despierta, un movimiento de 0,6 a 1,8 segundos y un sonido. En total son 42.

Las escenas de `ordenar` reutilizan dibujos de la escena viva siempre que sea posible.

## Otros dibujos

| Grupo | Piezas |
| --- | --- |
| Mapa | Primera época con seis lugares, en línea y a color; niebla para lo demás |
| Estampas | 6 para guardar, más el marco del álbum |
| San Juan Bosco | 7 gestos |
| Santo Domingo Savio | 4: camina, escucha, se alegra y reza |
| Grigio | 5: camina, sentado, mueve la cola, corre y echado |
| Anfitriones | San Bernabé, San Calixto, Santa Cecilia, San Justino, Santa Inés y San Ireneo, 3 gestos cada uno |
| Niños de hoy | 4 niños; 6 escenas de `vida`, con una imagen por opción |
| Oración | 6 imágenes quietas |
| Avatar | Piezas de `docs/04-arte/personajes.md`, en tres vistas |
| Interfaz | Iconos de seguir, repetir, altavoz, pausa, mapa, álbum, oración, adultos y ajustes |
| Tienda | Icono e imágenes de la ficha, en la etapa 8 |

## Música

| Clave | Uso | Carácter |
| --- | --- | --- |
| `COM-mus-viaje` | Portada y mapa | Alegre y tranquila; melodía que se reconoce |
| `COM-mus-relato` | Escenas vivas; crece con cada toque | Instrumentos sencillos: flauta, lira y percusión suave |
| `COM-mus-actividad` | Descubrimiento y práctica | Ligera, sin urgencia |
| `COM-mus-sagrado` | Cuando aparece Jesús o un ángel | Voces suaves, sin letra |
| `COM-mus-oracion` | Oración y rincón de oración | Muy suave, o silencio |

- La melodía de M01-L06 se detiene al comer el fruto y vuelve cuando Dios los busca.
- El canto gregoriano es antiguo y libre, pero una grabación o edición moderna puede tener derechos. Se registra la grabación, no solo la obra.
- No se afirma que esa sea la música real del siglo I o III.

## Efectos de sonido

- Los 42 de las escenas están en los guiones.
- Comunes: toque, pieza que encaja, acierto, pista, pasar momento, estampa y lugar que recupera el color.
- La pista suena como una invitación, no como un error.

## Registro de derechos

Ningún archivo entra en la aplicación sin su fila completa. Se aceptan obras propias, dominio público, CC0, CC BY y licencias que permitan publicarlas con CC BY-NC-SA 4.0. No se aceptan las que prohíben obras derivadas (ND) ni las que solo permiten uso personal.

| Archivo | Autor o herramienta | Origen | Licencia | Fecha | Instrucción de generación | Revisado por |
| --- | --- | --- | --- | --- | --- | --- |
| Letra Andika | SIL | Página oficial | OFL | Por descargar | | |
| `muestras/emulacion/` (dibujos y textos) | Claude | Este proyecto | CC BY-NC-SA 4.0 | 2026-12-31 | | Pendiente |
| `muestras/emulacion/andika-*.woff2` | SIL International | @fontsource/andika 6.0.2 | OFL 1.1, en `LICENCIA-ANDIKA.txt` | 2026-12-31 | | Pendiente |
| `muestras/escena-viva.html` | Claude | Este proyecto | CC BY-NC-SA 4.0 | 2026-12-31 | | Dirección, solo la idea |

Las imágenes hechas solo con inteligencia artificial no tienen protección de derecho de autor en Colombia, según la autoridad nacional. Ver `docs/04-arte/generacion-imagenes.md`.

## Orden de producción

1. M01-L01 completa: es la lección de la prueba de la etapa 5. Para la prueba bastan bocetos.
2. San Juan Bosco, Grigio, Santo Domingo Savio y el avatar.
3. Tras la prueba, el arte final de M01-L01.
4. Las otras cinco lecciones, en orden.
