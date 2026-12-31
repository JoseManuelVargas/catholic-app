---
etapa: 4
estado: borrador
fecha: 2026-12-31
depende_de: [docs/03-juego/escenas-vivas.md, docs/03-juego/epocas.md, docs/01-doctrina/fuentes.md]
---
# Guía visual

El aspecto final se mejora durante el desarrollo (D34). Esta guía fija lo que no debe cambiar.

## Estilo

Ilustración con aspecto 3D, inspirada en la **talla policromada** de las iglesias y en los pesebres: figuras con volumen, madera pintada a mano, telas ricas y luz de vela. Es una tradición católica muy presente en América y no se parece a una película o aplicación conocida.

- «3D» describe cómo se ve la imagen. No obliga a que el juego sea en 3D en tiempo real; eso se decide en la etapa 6.
- Caras expresivas y hermosas, ojos naturales, manos claras. Personas de unas cinco cabezas de alto.
- Textura suave de talla y pincel. Nunca plástico, muñeco de juguete ni piel de fotografía.
- Dorados discretos en nimbos y bordes, como el estofado de las imágenes antiguas.
- Dos estados por elemento: **dormido**, dibujo plano en el muro con línea de tinta marrón; y **despierto**, la figura cobra volumen, color y movimiento.
- El fondo sigue el arte de cada época: fresco, mosaico, manuscrito, vitral. Las figuras que despiertan comparten el mismo estilo 3D en todo el juego.

### Dos registros

| Registro | Para quién | Diferencia |
| --- | --- | --- |
| Figura | Santos, personajes bíblicos e históricos, niños de hoy | Proporciones estilizadas, gesto alegre y cercano |
| Sagrado | Jesús, la Virgen y los ángeles | Proporciones naturales, serenidad y majestad; nunca aspecto de dibujo animado |

## Color de la primera época

Tomado de los pigmentos de tierra de un fresco. El contraste se calculó sobre el fondo cal.

| Nombre | Valor | Uso | Contraste con cal |
| --- | --- | --- | --- |
| Cal | `#F6EDDA` | Fondo | |
| Tinta | `#3A2A1E` | Texto y contorno | 11,8 |
| Almagra | `#9C3B28` | Botón principal y mantos | 5,9 |
| Azul noche | `#2C4A66` | Cielo, agua y enlaces | 7,9 |
| Verde tierra | `#55693F` | Plantas y acierto | 5,2 |
| Ocre | `#C98A2B` | Ropa y luz. No para texto | 2,5 |
| Oro | `#E3B04B` | Círculo que indica dónde tocar, siempre con borde de tinta. No para texto | 1,7 |

- Texto claro sobre almagra, azul o verde: usar blanco; los tres superan 6,0.
- El error no usa rojo de alarma: el elemento vuelve a su sitio y aparece la pista.
- Las demás épocas definirán su paleta al prepararse, con tinta y letra iguales.

## Letra

- [Andika](https://en.wikipedia.org/wiki/Andika_(typeface)), hecha por SIL para programas de alfabetización, con licencia libre OFL. Redonda y negrita.
- Tamaño mínimo para el niño: 20 sp. Frases del relato: 24 sp. Zona de padres: 16 sp.
- Texto alineado a la izquierda, máximo dos renglones en pantalla. Sin mayúsculas sostenidas, salvo la palabra CRISTIANO de M01-L01.

## Composición

- Horizontal. Se dibuja en 16:9, con margen a los lados para teléfonos más anchos.
- Todo lo que se toca queda dentro del 80 % central de la pantalla.
- La frase va abajo, sobre una franja cal. Nunca tapa una cara.
- Tres capas: fondo, elementos que se tocan y primer plano. Cada elemento va por separado.
- La zona de toque puede ser mayor que el dibujo, con las medidas de `docs/03-juego/mecanicas.md`.

## Lo sagrado

El [Concilio de Trento, sesión 25](https://history.hanover.edu/texts/trent/ct25.html), enseña que el honor dado a una imagen se dirige a quien representa, que pintar escenas de la Escritura no hace visible la divinidad, y que se deben evitar la superstición y la falta de decoro. Se consultó en traducción inglesa.

| Figura | Cómo se dibuja | Nunca |
| --- | --- | --- |
| Dios Padre | Luz que viene de lo alto, sin figura | Anciano, mago o mano que juega |
| Jesús | Adulto, barba corta, túnica clara y manto. Nimbo con cruz. Rostro sereno y cercano | Caricatura, gesto cómico, objeto para tocar o avatar |
| Espíritu Santo | Paloma solo en el Bautismo del Señor; en otros momentos, luz | Paloma como mascota o personaje |
| Trinidad | Tres luces iguales que forman una sola | Tres personas idénticas, un rostro triple o un triángulo que se arma |
| Virgen María | Manto azul, vestido sobrio, nimbo. Joven y serena | Adornos llamativos o sensuales |
| Ángeles | Figura humana joven, túnica larga, luz suave. Las alas aparecen al darse a conocer | Bebés, hadas o superhéroes |
| Santos | Rasgos y objetos de su iconografía tradicional. Nimbo de aro fino. Alegres, fuertes y cercanos | Chistes sobre su martirio, ropa moderna o instrumentos de martirio en primer plano |
| Demonio | Serpiente pequeña en el paraíso; luces que se apagan en la caída de los ángeles | Monstruo que asusta, personaje simpático o rival con igual poder |
| Adán y Eva | Adultos, cubiertos por el follaje hasta los hombros | Desnudez o Eva como única culpable |
| Santa Cruz | Madera sencilla, quieta | Arma, llave, moneda o amuleto |

Jesús, la Virgen y los ángeles se ven dentro de la obra de arte, y no caminan por el mapa. Los santos guías y anfitriones sí acompañan al niño (D44).

## Exactitud de la primera época

| Asunto | Regla | Comprobación |
| --- | --- | --- |
| Pintura de catacumba | Pocas figuras por escena, pincelada suelta y marcos sencillos | [Resumen consultado](https://en.wikipedia.org/wiki/Early_Christian_art_and_architecture); falta una fuente especializada |
| Símbolos en los muros | Ancla, pez y buen pastor. No llenar los muros de cruces: en tiempo de persecución la cruz sencilla casi no aparece | Misma fuente |
| Bautismo de Jesús | Hay un ejemplo del siglo III en [San Calixto](https://www.christianiconography.info/Wikimedia%20Commons/baptismJesusCallistus.html). Allí aparece desnudo; en el juego va vestido con túnica | Comprobado |
| Adán y Eva | Hay ejemplo en [Marcelino y Pedro](https://haaimagehosting.omeka.fas.harvard.edu/items/show/317) | Comprobado |
| Jesús joven y sin barba | Era lo habitual. Se cambia a propósito (D42) | Decisión del proyecto |
| Casa de Antioquía | Casa de patio, muros encalados, lámparas de aceite, vasijas de barro | Por cotejar |
| Ropa | Túnica y manto; sandalias. Colores de tierra | Por cotejar |
| Catacumba de San Calixto | San Calixto la organizó por encargo del papa Ceferino ([resumen de EWTN](https://www.ewtn.com/es/catolicismo/santos/calixto-14802)) | Comprobado en ese resumen |

## Instrucciones para generar imágenes

- Las instrucciones completas de cada personaje y escena están en `docs/04-arte/catalogo/instrucciones.json`, en inglés, porque los modelos suelen responder mejor en ese idioma.
- El método, las herramientas y la revisión están en `docs/04-arte/generacion-imagenes.md`.
- No pedir «al estilo de» un artista vivo, una película o una aplicación.
