---
etapa: 0
estado: borrador
fecha: 2026-12-31
depende_de: [docs/00-vision.md]
---
# Registro de decisiones

Estados: **confirmada** (la aprobó la dirección del proyecto), **propuesta** (se trabaja con ella hasta que la dirección del proyecto la cambie), `PENDIENTE` (falta información; no inventar).

| Id | Decisión | Estado | Motivo |
| --- | --- | --- | --- |
| D01 | Edades de 7 a 18 años, por niveles | Confirmada, 2026-12-31 | Sirve para Primera Comunión y Confirmación |
| D02 | El enfoque principal es de 7 a 10 años | Confirmada, 2026-12-31 | Público más fuerte según la dirección del proyecto |
| D03 | Primero se planea; el código llega en la etapa 7 | Confirmada, 2026-12-31 | Pedido de la dirección del proyecto |
| D04 | Tres niveles: 7 a 10, 11 a 13 y 14 a 18 | Propuesta | Separa Primera Comunión, continuidad y Confirmación |
| D05 | La primera versión contiene solo N1 | Confirmada, 2026-12-31 | Permite terminar y probar algo completo |
| D06 | Primer módulo: M01, «Creo en Dios», con seis lecciones | Confirmada, 2026-12-31 | Corresponde a la lección preliminar y al primer artículo del Credo en San Pío X |
| D07 | Uso en casa, con apoyo opcional del catequista | Propuesta | No depende de que una parroquia lo adopte |
| D08 | Gratis, sin anuncios, compras ni cuentas | Propuesta | Protege al menor y simplifica Google Play |
| D09 | Funciona sin conexión y no recoge datos personales | Propuesta | Privacidad y acceso con mala señal |
| D10 | Español neutro | Propuesta | Sirve a varios países |
| D11 | País de referencia: Colombia | Confirmada, 2026-12-31 | Indicado por la dirección del proyecto |
| D12 | Una sola aplicación para todos los niveles | Propuesta; se revisa antes de construir N3 | Comparte motor y contenido |
| D13 | N1 sigue el enfoque de la catequesis tradicional | Confirmada, 2026-12-31 | Pedido de la dirección del proyecto; se detalla en las etapas 1 y 2 |
| D14 | Fuentes tradicionales con la jerarquía de `docs/01-doctrina/fuentes.md` | Confirmada, 2026-12-31 | Indicadas por la dirección del proyecto |
| D15 | No se usan documentos del Vaticano II ni posteriores, ni autores modernistas, protestantes o herejes | Confirmada, 2026-12-31 | Indicado por la dirección del proyecto |
| D16 | El Catecismo de 1992 y su Compendio son la única excepción a D15, como segundo nivel | Propuesta: lectura de sus palabras | La dirección los nombró en segundo nivel |
| D17 | Complementos: oración y piedad, María y sus dogmas, santos, e historia de la Iglesia frente a los mitos | Confirmada, 2026-12-31 | Indicado por la dirección del proyecto |
| D18 | Las normas prácticas vigentes, como el ayuno eucarístico, se enseñan según la diócesis | Propuesta | El niño necesita la norma que le aplicará su parroquia |
| D19 | El Rosario se enseña con quince misterios | Propuesta | Así está en Astete; los luminosos son de 2002 |
| D20 | Solo santos canonizados o venerados antes de 1962 | Propuesta | Coherencia con D15; deja fuera a Santa Laura Montoya |
| D21 | El temario sigue la estructura del Catecismo Mayor de San Pío X, con cada artículo del Credo y cada mandamiento, y con el Rosario | Confirmada, 2026-12-31 | Pedido de la dirección del proyecto |
| D22 | Ruta de Primera Comunión de 50 lecciones esenciales, con la Confesión antes que la Eucaristía | Confirmada, 2026-12-31 | El temario completo es largo para un año |
| D23 | Lección de ocho momentos fijos y de 8 a 12 minutos | Confirmada, 2026-12-31 | Relato, explicación y aplicación, con repaso y memoria |
| D24 | Sin vidas, rachas, monedas, clasificaciones ni avisos al niño | Confirmada, 2026-12-31 | Enseñar es el objetivo; se evita el uso compulsivo |
| D25 | La oración y la conciencia no se premian, no se miden y no se registran | Confirmada, 2026-12-31 | No confundir gracia con puntos y respetar la intimidad |
| D26 | Los estudios modernos se usan solo para el método, no para la doctrina | Propuesta | Compatible con D15 |
| D27 | Nombre del juego: La Ruta del Credo | Confirmada, 2026-12-31 | Describe el contenido y encaja con el mapa |
| D28 | Viaje por las épocas de la Iglesia, sin cambiar el orden del temario | Confirmada, 2026-12-31 | Une doctrina, historia y arte |
| D29 | Pantalla horizontal | Propuesta; se comprueba en la etapa 5 | Los relatos se ven como escenas |
| D30 | Las escenas bíblicas se contemplan, no se modifican | Propuesta | Distinguir lo que ocurrió de lo que es juego |
| D31 | Hasta cuatro perfiles, sin nombre real | Propuesta | Hermanos comparten teléfono; privacidad |
| D32 | El juego es muy gráfico e interactivo, con la Biblia App para Niños solo como modelo de interacción | Confirmada, 2026-12-31 | Pedido de la dirección del proyecto |
| D33 | Escenas vivas: cada toque hace avanzar el relato | Confirmada, 2026-12-31 | Los toques ajenos al relato distraen |
| D34 | El arte y la interacción de la muestra son un punto de partida; se mejoran durante el desarrollo | Confirmada, 2026-12-31 | La dirección aprobó la idea, no el acabado |
| D35 | El proceso y las decisiones se documentan en el repositorio, pensados para Claude Code | Confirmada, 2026-12-31 | Pedido de la dirección del proyecto |
| D36 | Los cursos de catecismo en video elegidos por la dirección sirven para estudiar el tono y la forma de explicar. No son fuente doctrinal ni se copian sus textos | Uso como ayuda: confirmada, 2026-12-31. Límites: propuesta | Coherencia con D14 y D15, y derechos de autor. Ver `docs/04-arte/referencias-tono.md` |
| D37 | Guiones, fichas y arte con licencia CC BY-NC-SA 4.0; el código, con MIT | Confirmada, 2026-12-31 | Parroquias y catequistas pueden copiar y adaptar, sin vender |
| D38 | Los videos se transcriben con herramientas de Python y no se suben las transcripciones | Método: confirmada, 2026-12-31. No subirlas: propuesta | Gasta menos y respeta que son obra de terceros |
| D39 | La voz de la aplicación se genera con una herramienta de Python de licencia abierta | Propuesta, a partir de una idea de la dirección del proyecto | Permite corregir una frase sin volver a un estudio. Ver `docs/04-arte/voces.md` |
| D40 | Las oraciones las graba una persona; el resto puede ser voz generada | Propuesta | Una oración pide naturalidad y respeto |
| D41 | Guía: Fermín, un peregrino ficticio, y su perro Migas | Sustituida por D44 y D45 | |
| D42 | Jesús se dibuja con sus rasgos tradicionales, aunque la escena imite un fresco antiguo | Propuesta | Un niño debe reconocerlo; el arte más antiguo lo mostraba joven y sin barba |
| D43 | Letra Andika en todo el juego | Propuesta; se comprueba en la etapa 5 | Hecha para quien empieza a leer y con licencia abierta |
| D44 | Los personajes del juego son santos y figuras católicas reales, no inventadas | Confirmada, 2026-12-31 | Motiva a los niños a amar a los santos y a querer ser santos |
| D45 | Guía: San Juan Bosco, con Grigio, su perro; compañero: Santo Domingo Savio | Confirmada, 2026-12-31 | Santo educador de niños, un niño santo, y un perro que él mismo describió |
| D46 | Las imágenes tienen aspecto 3D, muy atractivo, católico y tradicional | Confirmada, 2026-12-31 | Pedido de la dirección del proyecto |
| D47 | El estilo 3D se inspira en la talla policromada de las iglesias y los pesebres | Propuesta | Es 3D, es tradición católica y distingue al juego de otros |
| D48 | Las frases de los santos son adaptaciones apoyadas en una fuente, nunca citas inventadas. Jesús, la Virgen y los ángeles no hablan con palabras inventadas | Propuesta | Permite que los santos sean cercanos sin atribuirles lo que no dijeron |
| D49 | Las imágenes se generan con FLUX, GPT Image o Qwen; Gemini queda fuera del arte final mientras no se aclaren sus condiciones | Propuesta | Las condiciones de Gemini prohíben usar el servicio en aplicaciones para menores de 18 |
| D50 | Antes de la etapa 5 se valida una emulación jugable en HTML, con dibujos sencillos | Confirmada, 2026-12-31 | Comprobar el recorrido completo antes de seguir. Ver `docs/03-juego/emulacion.md` |
| D51 | Las imágenes se generan en un servicio en línea, no en el computador de la dirección | Propuesta | Ese equipo tiene gráficos integrados, insuficientes para estos modelos |

## Pendientes

| Id | Falta | Quién | Límite |
| --- | --- | --- | --- |
| P01 | Nombre del revisor doctrinal (sacerdote o catequista) | Dirección | Antes de cerrar la etapa 1 |
| P02 | Si la diócesis pide aprobación para la aplicación (canon 827) | Dirección, con la diócesis | Antes de la etapa 8 |
| P03 | Edad y requisitos locales para Primera Comunión y Confirmación | Dirección, con la parroquia | Antes de cerrar el temario de cada nivel |
| P04 | Cotejar citas y fórmulas en las fuentes de nivel 1 | Claude, y el revisor | Antes de escribir guiones, etapa 4 |
| P05 | Comprobar que el nombre está libre en Google Play y como marca | Dirección, con ayuda de Claude | Antes de la etapa 8 |
| P06 | Tecnología | Claude propone, la dirección aprueba | Etapa 6 |
| P07 | Resuelto en D37 | | |
| P08 | Si las imágenes generadas se retocan a mano, y quién lo hace | Dirección, con propuesta de Claude | Antes de la etapa 7 |
| P11 | Herramienta y presupuesto para generar imágenes en línea. El computador disponible tiene gráficos integrados (D51) | Dirección | Antes de la prueba de estilo |
| P09 | Elegir la voz después de oír muestras | Dirección | Etapa 5 |
| P10 | Resuelto: ver `docs/04-arte/referencias-tono.md` | | |
