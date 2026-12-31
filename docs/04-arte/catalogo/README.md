---
etapa: 4
estado: borrador
fecha: 2026-12-31
depende_de: [docs/04-arte/guia-visual.md, docs/04-arte/personajes.md, docs/01-doctrina/temario.md]
---
# Catálogo de personajes

Insumo para la parte gráfica. Reúne 131 figuras para todo el temario de N1, y 7 escenas para la primera versión.

| Grupo | Figuras |
| --- | --- |
| [Figuras sagradas y ángeles](sagradas.md) | 15 |
| [Antiguo Testamento](biblia-antiguo.md) | 15 |
| [Nuevo Testamento](biblia-nuevo.md) | 34 |
| [Santos de los primeros siglos](primeros-siglos.md) | 20 |
| [Edad Media](edad-media.md) | 18 |
| [Siglos XVI a XVIII](edad-moderna.md) | 15 |
| [Siglos XIX y XX](edad-contemporanea.md) | 14 |

## Archivo de instrucciones

[instrucciones.json](instrucciones.json) contiene una entrada por imagen:

| Campo | Qué es |
| --- | --- |
| `clave` | Nombre estable; también será el nombre del archivo de imagen |
| `nombre` y `grupo` | Para encontrarla |
| `tipo` | `figura`, `sagrado` o `escena`, según `docs/04-arte/guia-visual.md` |
| `modulos` | Dónde se usa |
| `instruccion` | Texto completo, listo para copiar en la herramienta |

El campo `evitar`, al principio, es la lista de lo que no debe aparecer. Se pega como instrucción negativa si la herramienta la admite; si no, se añade al final como «Avoid: …».

## Qué hacer primero

Para M01 bastan estas figuras: `san-juan-bosco`, `santo-domingo-savio`, `grigio`, `san-bernabe`, `san-calixto`, `santa-cecilia`, `san-justino`, `santa-ines`, `san-ireneo`, las de sus seis escenas y las escenas `escena-m01-l01` a `escena-m01-l06`.

## Comprobación pendiente

- Los símbolos y vestidos se escribieron a partir de la iconografía conocida y están `por cotejar`. Buscar una obra tradicional de referencia, anterior a 1962.
- El rostro de los santos fotografiados o retratados en vida, como San Juan Bosco, Santo Domingo Savio, Santa Teresita o San Pío X, se compara con sus retratos.
- La lista incluye algunos santos que no tienen todavía lección propia. Son material para M15, fiestas y estampas; añadirlos no cambia el temario aprobado.
