---
etapa: 0
estado: aprobado
fecha: 2026-12-31
depende_de: []
---
# Visión del juego

**La Ruta del Credo** es un juego católico para Android que enseña la fe como una catequesis interactiva. Enseñar es el objetivo principal; la diversión es el medio.

Las decisiones y su estado están en `docs/decisiones.md`. Los términos se definen en `docs/glosario.md`.

## Público

La aplicación cubre de 7 a 18 años, por niveles. El nivel 1 es el enfoque principal y el único de la primera versión.

| Nivel | Edad | Apoya | Estado |
| --- | --- | --- | --- |
| N1 | 7 a 10 | Catequesis de Primera Comunión | Primera versión |
| N2 | 11 a 13 | Continuidad después de la Primera Comunión | Futuro |
| N3 | 14 a 18 | Catequesis de Confirmación | Futuro |

- Las edades orientan; no sustituyen los requisitos de cada parroquia o diócesis para recibir un sacramento.
- Completar un nivel no acredita la preparación sacramental.
- Cada nivel tiene su propio temario, lenguaje, tono visual y dificultad. N3 no es N1 con textos más largos.

### Personas que lo usan

- **Niño de N1:** juega en casa, lee frases cortas y puede necesitar voz.
- **Padre, madre o cuidador:** instala, acompaña y ve el avance.
- **Catequista:** puede recomendar lecciones como apoyo; no es necesario para jugar.

## Promesa

Al terminar una lección de N1, el niño puede contar con sus palabras la idea central, reconocer de dónde viene y proponer un gesto concreto para vivirla.

## Primera versión

Incluye:

- Nivel N1.
- Enfoque de catequesis tradicional.
- Un módulo, `M01`, «Creo en Dios», con seis lecciones; ver `docs/01-doctrina/temario.md`.
- Avatar del niño y mapa de avance.
- Voz para los textos principales.
- Zona de padres.
- Uso completo sin conexión, en español.

Queda preparado, pero no se construye:

- Niveles N2 y N3. El contenido y la arquitectura deben permitir añadirlos sin rehacer N1.

No incluye:

- Anuncios, compras, cuentas ni recogida de datos personales.
- Chat, comentarios ni contacto entre usuarios.
- Respuestas doctrinales generadas en vivo por inteligencia artificial.
- Certificados sacramentales.

## Principios

Cuando dos objetivos choquen, gana el que esté más arriba.

1. Fidelidad a la fe de la Iglesia.
2. Seguridad y privacidad del menor.
3. Aprendizaje.
4. Diversión.
5. Cantidad de contenido.

Reglas que se derivan:

- Toda afirmación doctrinal lleva una fuente.
- Ningún contenido doctrinal se publica sin la aprobación del revisor.
- Los puntos premian el aprendizaje, nunca la oración, los sacramentos ni la gracia.
- El niño no controla a Jesús. Las palabras de Jesús salen de la Escritura.
- El error se trata como ocasión para aprender, sin castigo ni miedo.

## Cómo sabremos que funciona

Se observa en las pruebas de la etapa 5, sin recoger datos desde la aplicación. Las metas son iniciales y se revisan en la etapa 2.

- Al menos 4 de 5 niños explican la idea central con sus palabras.
- Al menos 4 de 5 terminan la lección sin ayuda para manejar el juego.
- Al menos 3 de 5 piden seguir o repetir.

## Riesgos

| Riesgo | Respuesta |
| --- | --- |
| El rango de 7 a 18 años dispersa el proyecto | Solo N1 en la primera versión |
| Los adolescentes ven la aplicación como infantil | N3 tendrá su propio tono; se decide si va en la misma aplicación antes de construirlo |
| No hay revisor doctrinal | Se puede planear y redactar, pero no publicar |
| Un texto o imagen no tiene permiso de uso | Registro de derechos en las etapas 1 y 4 |
