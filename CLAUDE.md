# La Ruta del Credo

Juego católico para Android: catequesis interactiva para edades de 7 a 18 años, por niveles. La primera versión es solo para N1 (7 a 10 años) y contiene el módulo M01.

## Estado

- Etapas 0 a 3 aprobadas. Etapa en curso: 4. Los personajes están aprobados; la dirección valida la emulación de `muestras/emulacion/` antes de pasar a la 5 (D50).
- Las fichas doctrinales y los guiones esperan al revisor doctrinal (`PENDIENTE`).
- **Fase de planeación: no escribir código del juego** hasta que la dirección del proyecto apruebe la etapa 6. Hasta entonces no hay comandos de compilación ni pruebas. `muestras/` es material para validar el diseño, no el juego.

El avance y las condiciones de cierre están en `docs/plan.md`.

## Qué leer

El índice completo es `docs/README.md`. Leer solo lo que pide la tarea:

| Tarea | Documentos |
| --- | --- |
| Cualquiera | `docs/00-vision.md` y `docs/decisiones.md` |
| Entender por qué algo es así | `docs/proceso.md` |
| Escribir textos o nombrar cosas | `docs/glosario.md` |
| Contenido de fe | `docs/01-doctrina/fuentes.md`, `docs/01-doctrina/temario.md` y la ficha de la lección |
| Lección o actividad | `docs/02-pedagogia/estructura-leccion.md`, `docs/02-pedagogia/reglas.md`, `docs/02-pedagogia/matriz-aprendizaje.md` |
| Pantalla, escena o mecánica | `docs/03-juego/concepto.md`, `escenas-vivas.md`, `epocas.md`, `recorrido.md`, `mecanicas.md` y `pantallas.md`, en la misma carpeta |
| Emulación jugable | `docs/03-juego/emulacion.md` |
| Patrón de una lección completa | `docs/03-juego/leccion-modelo.md` |
| Dibujar, describir o generar imágenes | `docs/04-arte/guia-visual.md`, `personajes.md`, `catalogo/README.md`, `generacion-imagenes.md` y `recursos.md`, en la misma carpeta |
| Textos y voces de una lección | `docs/04-arte/guiones/README.md`, el guion de la lección, `docs/04-arte/voces.md` y `docs/04-arte/referencias-tono.md` |
| Lectura, contraste, sonido y movimiento | `docs/04-arte/accesibilidad.md` |

Las reglas de `.claude/rules/` se cargan solas al abrir los archivos a los que se refieren.

## Reglas

- Escribir la documentación en español claro.
- No inventar doctrina, citas ni datos. Si falta algo, escribir `PENDIENTE` y preguntar.
- No dar por aprobado un contenido doctrinal sin registro en `docs/01-doctrina/revision.md`.
- No añadir anuncios, compras, cuentas, chat ni recogida de datos.
- No premiar, medir ni registrar la oración, los sacramentos o las respuestas de conciencia.
- El repositorio es público: no subir datos personales ni textos, imágenes o música sin permiso registrado.
- Licencias: el código es MIT; documentos, guiones, muestras y arte son CC BY-NC-SA 4.0. No mezclar recursos con licencia incompatible.
- `herramientas/` contiene programas de apoyo a la documentación, no código del juego. No subir nunca las transcripciones de videos.
- Usar los identificadores del glosario: `N1`, `M01`, `M01-L03`, `M01-L03-A02`, `M01-L03-O1`, `S05`, `D12`.

## Cambios de rumbo

1. Registrar la decisión en `docs/decisiones.md` con el siguiente número. No reutilizar ni borrar números: si una decisión cambia, anotar cuál la sustituye.
2. Marcarla «Confirmada» solo si la dirección del proyecto la aprobó. Claude propone; no confirma.
3. Actualizar los documentos afectados y añadir una entrada a `docs/proceso.md`.

## Formato de los documentos

Un tema por archivo. Cada archivo de `docs/` empieza con `etapa`, `estado` (borrador o aprobado), `fecha` y `depende_de`. Si cambia un documento, revisar los que dependen de él.
