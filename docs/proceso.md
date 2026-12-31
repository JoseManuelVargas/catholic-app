---
etapa: 0
estado: aprobado
fecha: 2026-12-31
depende_de: [docs/decisiones.md, docs/plan.md]
---
# Proceso

Cuenta cómo se llegó a cada resultado, para no repetir discusiones ni deshacer algo sin saber su motivo. Las decisiones están en `docs/decisiones.md`; aquí está la historia. Las entradas nuevas van al final de su etapa.

## Forma de trabajo

1. Claude redacta los documentos de una etapa.
2. La dirección del proyecto los revisa, pide cambios o los aprueba.
3. Lo aprobado se registra y sirve de base a la etapa siguiente.

La doctrina necesita además la aprobación de un revisor con formación doctrinal. La aprobación de la dirección no la reemplaza.

## Plan inicial

La dirección propuso seis etapas: doctrina, pedagogía, estructura del juego, personajes, arquitectura y código. Se conservó el orden y se corrigió lo siguiente:

- Se añadió la etapa 0, porque la edad cambia la doctrina, los textos y las reglas de la tienda.
- La etapa 1 incluye derechos de uso y revisión, además de los temas.
- La pedagogía termina en mecánicas, para no hacer un cuestionario con adornos.
- La etapa 4 incluye guion, voces y accesibilidad.
- Se añadió la etapa 5, porque corregir un prototipo cuesta menos que corregir código.
- El código se construye por entregas, y la etapa 8 cubre la publicación.

## Etapa 0. Definición

- **Pedido:** edades de 7 a 18 años por niveles, para Primera Comunión y Confirmación, con más fuerza en 7 a 10. Primera versión solo para 7 a 10, con catequesis tradicional. País: Colombia.
- **Resultado:** D01 a D13. N2 y N3 quedan preparados, pero no se construyen.

## Etapa 1. Doctrina y fuentes

- **Pedido:** Astete, Ripalda, San Pío X, Santo Tomás, concilios y encíclicas tradicionales como base; el Catecismo de la Iglesia Católica y su Compendio en segundo nivel; Biblia de Straubinger y de Torres Amat. Sin documentos del Vaticano II ni posteriores, y sin fuentes modernistas, protestantes o de herejes. Añadir oración, María, santos e historia de la Iglesia.
- **Cambio 1:** el primer módulo propuesto era la vida de Jesús. Pasó a ser «Creo en Dios», que es el orden de los catecismos tradicionales (D06).
- **Cambio 2:** el primer temario agrupaba demasiado. La dirección pidió seguir de cerca el Catecismo Mayor de San Pío X, con el Rosario, los artículos del Credo y los mandamientos. Se rehízo con 97 lecciones (D21).
- **Problema resuelto:** 97 lecciones son muchas para un año de catequesis. Se marcó una ruta de 50 esenciales (D22).
- **Comprobado:** las preguntas 1 a 478 del Catecismo Mayor están cubiertas, salvo la 338, que falta en la edición consultada.
- **Sin comprobar:** las citas marcadas `por cotejar`, y la numeración del Catecismo Mayor después de la 478.

## Etapa 2. Pedagogía

- **Resultado:** lección de ocho momentos fijos (D23), sin vidas, monedas, rachas ni clasificaciones (D24). La oración y la conciencia no se premian ni se registran (D25).
- **Motivo principal:** el aprendizaje va dentro de la acción de juego y no como adorno. La evidencia está en `docs/02-pedagogia/metodologia.md`.
- **Comprobado:** las 18 actividades de M01 corresponden a los 18 objetivos de sus fichas.

## Etapa 3. Diseño del juego

- **Primera propuesta:** un mapa de peregrino con actividades. No se aprobó.
- **Pedido:** un juego muy interactivo y gráfico, con la Biblia App para Niños como ejemplo, quizá cambiando de época de la historia de la Iglesia al avanzar.
- **Cambio:** se rediseñó con dos ideas. En las escenas vivas, cada toque hace avanzar el relato (D33). En el viaje por épocas, cada módulo ocurre en un siglo y se cuenta con el arte de ese tiempo (D28).
- **Límite:** de la Biblia App para Niños se toma solo la forma de interactuar. No se usan sus textos ni su arte (D15, D32).
- **Muestra:** `muestras/escena-viva.html` enseña una escena con siete toques y dos preguntas. Se probó en un navegador a tamaño de teléfono; no se ha probado con niños.
- **Aprobación:** la dirección aprobó la idea y el nombre, La Ruta del Credo (D27). El arte y la interacción se mejorarán en el desarrollo (D34).

## Etapa 4. Personajes, guion y multimedia

- **Consulta:** si conviene ayudarse de cursos de catecismo en YouTube para los textos y conversaciones.
- **Respuesta:** sí, para el tono, las comparaciones y la forma de explicar. La doctrina sale de las fuentes aprobadas y no se copian guiones (D36).
- **Pedido:** la dirección envió cinco listas de video y pidió transcribirlas con Python, en lugar de analizarlas con inteligencia artificial, para gastar menos. También sugirió generar así la voz de la aplicación (D38, D39).
- **Licencia:** la dirección eligió CC BY-NC-SA 4.0 para el contenido; el código sigue con MIT (D37).
- **Corrección de la etapa 3:** en la escena de Tobías, el ángel aparecía después de la despedida. En el libro lo encuentra antes de partir; se corrigió el orden.
- **Hallazgo:** en el arte cristiano más antiguo casi no hay cruces sencillas y Jesús suele aparecer joven y sin barba. Se tuvo en cuenta en `docs/04-arte/guia-visual.md`.
- **Primera propuesta de personajes:** un guía ficticio, Fermín, con testigos ficticios de cada época. No se aprobó.
- **Pedido:** usar santos y personajes católicos reales, porque motivan a los niños a amar y desear la santidad, y preparar lo necesario para generar imágenes en 3D muy atractivas, católicas y tradicionales.
- **Cambio:** San Juan Bosco guía el viaje y seis santos de los primeros siglos reciben al niño en M01 (D44, D45). Se creó un catálogo de 131 personajes con instrucciones para generar sus imágenes (D46, D47).
- **Problema resuelto:** si los santos hablan, se corre el riesgo de atribuirles lo que no dijeron. Se separó «adaptación» de «cita» (D48).
- **Hallazgo:** las condiciones de Gemini prohíben usarlo en aplicaciones dirigidas a menores de 18 años, así que no se propone para el arte final (D49).
- **Transcripción terminada:** 131 videos, en el computador de la dirección, con `herramientas/transcribir.py`. Los textos no están en el repositorio.
- **Ajuste de tono:** con fragmentos de los dos cursos de Comunión se cambiaron cinco puntos de los guiones de M01. El detalle, y lo que se decidió no tomar, está en `docs/04-arte/referencias-tono.md`.
- **Aprobación:** la dirección aprobó los personajes (D45).
- **Pedido:** una pequeña emulación del juego en HTML, con gráficos simples, para estar seguros antes de la etapa siguiente (D50).
- **Resultado:** `muestras/emulacion/` permite jugar las seis lecciones de M01, con mapa, álbum, rincón de oración y zona de padres. Falta la validación de la dirección. Lo comprobado y lo provisional está en `docs/03-juego/emulacion.md`.
- **Imágenes:** el computador de la dirección tiene gráficos integrados, así que se propone generarlas en línea (D51).

## Riesgos abiertos

- No hay revisor doctrinal (P01). Se puede redactar, pero no publicar.
- La diócesis puede pedir cambios por la exclusión de fuentes posteriores al Vaticano II (P02). Conviene consultarla antes de invertir en arte y código.
- La voz generada debe sonar natural en español latino. No se ha probado todavía (P09).
