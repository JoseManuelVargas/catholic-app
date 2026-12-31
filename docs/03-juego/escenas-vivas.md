---
etapa: 3
estado: aprobado
fecha: 2026-12-31
depende_de: [docs/03-juego/concepto.md, docs/03-juego/epocas.md, docs/02-pedagogia/reglas.md]
---
# Escenas vivas

Una escena viva es una obra de arte de la época que el niño despierta con los dedos. Dormida es un dibujo plano en el muro; al tocarla, sus figuras cobran volumen y color. Cada toque hace avanzar el relato, da color, movimiento y sonido, y enseña una cosa.

La muestra `muestras/escena-viva.html` enseña el comportamiento esperado. Es una referencia de diseño, no código para reutilizar.

## Referencia

La Biblia App para Niños se toma solo como modelo de interacción: [animaciones que responden al toque, aventuras interactivas y actividades para recordar](https://apps.apple.com/mx/app/bible-for-kids/id668692393?ls=1). No se usan sus textos, enfoque, personajes ni dibujos. Es de una organización no católica (D15) y su arte tiene derechos.

## Por qué el toque lleva el relato

Una revisión de [43 estudios con 2.147 niños](https://pmc.ncbi.nlm.nih.gov/articles/PMC4647204) encontró que la animación, la música y los sonidos ayudan a comprender un cuento. Los puntos interactivos y juegos sueltos, en cambio, distraían. Por eso aquí no hay sorpresas ajenas al relato mientras se narra.

## Reglas

1. **Un toque, una frase, un cambio.** Cada frase del narrador espera un toque y produce un cambio visible que muestra lo que dice.
2. **De 6 a 9 toques por escena.** El niño nunca pasa más de 8 segundos sin poder actuar.
3. **Respuesta inmediata.** El dibujo reacciona en menos de 100 ms y suena algo.
4. **Orden guiado.** Un círculo suave indica dónde tocar. Un toque cerca también vale; un toque en otro lugar no regaña ni desordena.
5. **Toque libre al final.** Terminado el relato, todo lo despierto vuelve a moverse al tocarlo. Es premio y repaso a la vez.
6. **El niño restaura la obra; no realiza el hecho.** Dios crea, y el niño devuelve el color al fresco que lo cuenta. La narración siempre dice quién actúa.
7. **Sin sonido y sin movimiento también funciona.** Hay texto en pantalla y se respeta el ajuste de reducir animaciones.

## Respuesta de lo sagrado

| Elemento | Al tocarlo | Nunca |
| --- | --- | --- |
| Animales, plantas, agua, objetos | Saltan, vuelan, suenan, crecen | |
| Personas corrientes | Saludan, miran, hacen su tarea | Burla o caída cómica |
| Santos y ángeles | Gesto propio y cercano: sonríen, saludan, muestran su símbolo, señalan a Dios | Cosquillas, bailes o caras graciosas |
| Jesús y la Virgen | La escena se calma, la luz se acerca y suena un canto suave | Reacciones cómicas o palabras inventadas |
| Dios Padre | No es un punto de toque; su acción se ve en lo creado | Figura que responde al dedo |
| La Cruz y la Eucaristía | Quietud y luz | Movimiento de juguete |

## Interacción en los ocho momentos

| Momento | Interacción |
| --- | --- |
| `repaso` | Objetos de escenas anteriores que se tocan para responder |
| `relato` | Escena viva principal |
| `descubrimiento` y `practica` | Mecánicas dentro de la misma obra de arte, no en una pantalla aparte |
| `memoria` | La fórmula se arma tocando piezas que suenan; al completarla se oye entera |
| `vida` | Escena corta con un niño de hoy; al elegir, la escena muestra lo que pasa |
| `oracion` | La única parte quieta: sin puntos de toque, salvo «Seguir» |
| `cierre` | El lugar completo recupera el color y la estampa sale de la obra |

## Escenas de M01

| Lección | Escena viva | Toques, en orden |
| --- | --- | --- |
| M01-L01 | Una casa cristiana en Antioquía | Puerta; vecinos que entran; pan compartido; enfermo atendido; familia que reza; vecino que pregunta; el nombre «cristianos» |
| M01-L02 | Fresco de los Apóstoles | Jesús los envía; barco; ciudad; pueblo; camino; todos anuncian la misma fe; el Credo reunido |
| M01-L03 | Fresco de la creación | Luz; cielo y mar; plantas; sol, luna y estrellas; peces y aves; animales; hombre y mujer |
| M01-L04 | Fresco del Jordán | Río; Juan; Jesús se acerca; agua; paloma; la voz, como ondas de luz; Gloria al Padre |
| M01-L05 | Fresco de Tobías | Encuentro con un joven; bendición del padre; el río; el pez; oración con Sara; regreso y curación; el joven es San Rafael |
| M01-L06 | Fresco del paraíso | Jardín; árbol; serpiente; fruto; se esconden; Dios los busca; la promesa y una estrella |

En L06, el toque del fruto muestra lo que hicieron Adán y Eva; el niño no lo toma por ellos. Aparecen cubiertos por la vegetación o con túnicas.

Las escenas se inspiran en el arte de su época. No se afirma que esos frescos existan tal cual en una catacumba.

## Qué necesita cada escena

Para arte (etapa 4) y programación (etapa 6):

- Cada elemento dibujado por separado, con versión en línea y versión a color.
- Un movimiento breve por elemento, de 0,6 a 1,8 segundos.
- Un sonido por elemento y una frase grabada por toque.
- Orden, zona de toque y frase descritos en datos, para crear escenas sin cambiar el código.
- Coste mayor que el de una lámina fija: M01 suma seis escenas y unos 42 elementos animados. Por eso la primera versión se queda en un módulo.
