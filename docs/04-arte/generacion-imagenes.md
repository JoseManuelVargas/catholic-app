---
etapa: 4
estado: borrador
fecha: 2026-12-31
depende_de: [docs/04-arte/guia-visual.md, docs/04-arte/catalogo/README.md]
---
# Generar las imágenes con aspecto 3D

Qué herramienta usar, cuánto cuesta y cómo lograr que todas parezcan del mismo juego. Precios en dólares, consultados el 31 de diciembre de 2026; cambian con frecuencia. No se ha generado ninguna imagen todavía.

## Herramientas

| Herramienta | Costo | Permisos | Valoración |
| --- | --- | --- | --- |
| [FLUX](https://bfl.ai/pricing), por internet | Entre 0,01 y 0,07 por imagen | [El usuario es dueño del resultado y puede usarlo comercialmente](https://bfl.ai/legal/developer-terms-of-service) | **Probar primero.** Acepta imágenes de referencia para repetir un personaje |
| GPT Image, de OpenAI | [Entre 0,005 y 0,21 por imagen](https://aiweekly.co/learning-ai/ai-applications/best-ai-image-generators) | [El usuario es dueño del resultado](https://openai.com/policies/business-terms) | **Probar también.** Corrige bien con instrucciones escritas |
| [Qwen-Image-Edit](https://huggingface.co/Qwen/Qwen-Image-Edit-2511), en el propio computador | Gratis | Apache 2.0 | Mejor opción libre. Mantiene el personaje. Una versión reducida del modelo hermano pide [unos 14 GB de memoria gráfica](https://dev.to/gary_yan_86eb77d35e0070f5/qwen-image-2512-gguf-complete-guide-to-running-ai-image-generation-on-consumer-hardware-1l6c); sin tarjeta tarda varios minutos por imagen |
| [Qwen-Image-Layered](https://huggingface.co/Qwen/Qwen-Image-Layered) | Gratis | Apache 2.0 | Separa una imagen en capas transparentes. Muy útil para animar las escenas; necesita una tarjeta gráfica potente |
| Midjourney | Desde 10 al mes | Uso comercial para suscriptores | Muy atractiva, pero el trabajo es más manual |
| Gemini (Nano Banana) | [Entre 0,04 y 0,24 por imagen](https://ai.google.dev/gemini-api/docs/pricing) | [Sus condiciones](https://ai.google.dev/gemini-api/terms) prohíben usar el servicio en aplicaciones dirigidas a menores de 18 | **No usar para el arte final** hasta aclarar si alcanza a imágenes ya hechas. Sirve para bocetos |

### Modelos 3D que se pueden girar o animar

Solo hacen falta si la etapa 6 decide usar 3D en tiempo real. [Meshy y Tripo](https://metacreations.com/3d/ai-3d-model-generators/) convierten una imagen en modelo y le ponen esqueleto, desde unos 20 al mes con uso comercial. Blender es gratuito y sirve para corregirlos. Las imágenes frontales de este catálogo son un buen punto de partida.

## Presupuesto orientativo

Son cálculos propios con 6 intentos por imagen y 0,05 por intento.

| Alcance | Imágenes | Costo |
| --- | --- | --- |
| Prueba de estilo | 5 | Unos 2 dólares |
| Primera versión, M01 | Unas 120, con gestos y elementos | Unos 36 dólares |
| Las 138 del catálogo | 138 | Unos 41 dólares |

No incluye retoque humano, que será lo más costoso en tiempo.

## Método

1. **Prueba de estilo.** Generar `san-juan-bosco`, `santa-ines`, `jesus-maestro`, `virgen-madre` y `escena-m01-l05` con dos herramientas. La dirección elige.
2. **Imagen maestra.** La elegida de cada figura se guarda como referencia. Desde entonces se adjunta siempre al pedir otro gesto.
3. **Hoja de personaje.** Pedir de frente, de lado, de espaldas y tres expresiones, con la imagen maestra adjunta.
4. **Gestos.** Pedir uno por vez: «Same character, same clothing and style as the reference image. Now he waves with his right hand».
5. **Escenas por capas.** Generar el fondo sin figuras y cada elemento `E` por separado, sobre fondo liso o transparente.
6. **Dormido y despierto.** A partir de la imagen despierta: «Turn this into a flat faded fresco line drawing in brown ink on a lime plaster wall, same pose».
7. **Retoque y revisión.** Corregir, revisar y registrar en `docs/04-arte/recursos.md`.

Este trabajo se puede automatizar con un programa de Python que lea `instrucciones.json`. La clave de acceso a la herramienta nunca se guarda en el repositorio.

## Revisión de cada imagen

- [ ] Manos con cinco dedos, ojos y nimbo correctos.
- [ ] El símbolo es el de ese santo y está bien dibujado: llaves, palma, rosario, custodia.
- [ ] La cruz y el crucifijo tienen forma correcta. La Hostia y el cáliz se tratan con reverencia.
- [ ] Ropa sobria y de su época. Hábito de su orden, con sus colores.
- [ ] Jesús y la Virgen se ven serenos y dignos, sin aire de caricatura.
- [ ] No hay letras falsas, marcas ni símbolos ajenos a la fe católica.
- [ ] No se parece a un personaje o actor conocido.
- [ ] El revisor doctrinal aprobó las figuras sagradas.

## Derechos

- En Colombia, la autoridad de derecho de autor considera que [lo creado solo por inteligencia artificial no tiene protección](https://www.asuntoslegales.com.co/actualidad/si-crea-una-obra-usando-inteligencia-artificial-de-quien-son-los-derechos-de-autor-4100317), porque el autor debe ser una persona. Otros podrían copiar esas imágenes. Un aporte humano claro, como composición y retoque, ayuda a protegerlas.
- La licencia CC BY-NC-SA 4.0 del proyecto solo tiene fuerza sobre lo que sí esté protegido.
- No subir nunca fotos de niños reales a estas herramientas; las condiciones de FLUX lo prohíben, y además algunas pueden usar lo que se sube para entrenar sus modelos.
- No subir como referencia una pintura moderna, una fotografía ajena ni un fotograma. Sí se pueden usar obras antiguas de dominio público, revisando los derechos de la fotografía.
- La norma de Google Play sobre [contenido generado con inteligencia artificial](https://support.google.com/googleplay/android-developer/answer/14094294?hl=en) se dirige a aplicaciones que lo generan. Este juego solo mostraría imágenes ya hechas; se comprueba de nuevo en la etapa 8.
