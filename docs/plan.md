---
etapa: 0
estado: aprobado
fecha: 2026-12-31
depende_de: [docs/00-vision.md]
---
# Plan por etapas

Cada etapa se cierra cuando la dirección del proyecto aprueba su documentación, y la siguiente parte de esos archivos. La planeación cubre las etapas 0 a 6, la lista de tareas de la 7 y la lista de control de la 8.

| Etapa | Qué resuelve | Se cierra cuando | Estado |
| --- | --- | --- | --- |
| 0. Definición | Para quién es, qué promete y qué queda fuera | Hay edad, país y primer tema | Aprobada |
| 1. Doctrina y fuentes | Qué se enseña, en qué orden y con qué respaldo | Cada afirmación tiene su cita y el revisor conoce el temario | Temario aprobado; fichas en espera del revisor |
| 2. Pedagogía | Cómo aprende el niño y cómo se comprueba | Cada objetivo tiene una acción de juego y una evidencia | Aprobada |
| 3. Diseño del juego | Tipo de juego, recorrido, reglas y pantallas | Una lección se puede contar de principio a fin | Aprobada |
| 4. Personajes, guion y multimedia | Quién aparece, cómo se ve, qué dice y cómo suena | La primera lección tiene guion completo y lista de recursos | Personajes aprobados; en validación con la emulación. Los guiones esperan al revisor |
| 5. Prototipo y validación | Si los niños entienden, disfrutan y aprenden | Se probó con niños y se corrigieron las etapas 2 a 4 | Por empezar |
| 6. Arquitectura | Tecnología, datos, estructura y pruebas | Claude Code puede empezar la primera tarea sin preguntar | Por empezar |
| 7. Codificación | El juego, por entregas | Cada entrega funciona en un teléfono real | Por empezar |
| 8. Pruebas y publicación | Calidad, aprobación y Google Play | La aplicación está publicada y hay un plan de mantenimiento | Por empezar |

## Entregas que faltan

### Etapa 4. Personajes, guion y multimedia

- `docs/04-arte/guia-visual.md`: estilo, colores, tipografía y criterios para lo sagrado.
- `docs/04-arte/personajes.md`: guía, santos anfitriones y avatares.
- `docs/04-arte/catalogo/`: personajes bíblicos, santos e históricos, con instrucciones para generar sus imágenes.
- `docs/04-arte/generacion-imagenes.md`: herramientas, costo, licencia y método.
- `docs/04-arte/guiones/`: textos y voces de cada lección de M01.
- `docs/04-arte/referencias-tono.md`: cursos en video y cómo se usan.
- `docs/04-arte/voces.md`: generación de voz y licencias.
- `docs/04-arte/recursos.md`: imágenes, animaciones, música y sonidos, con autor y licencia.
- `docs/04-arte/accesibilidad.md`: voz, contraste, tamaños y subtítulos.
- `docs/03-juego/emulacion.md` y `muestras/emulacion/`: M01 jugable en un navegador, para validarlo antes de la etapa 5 (D50).

### Etapa 5. Prototipo y validación

Se prueba la lección modelo con unos cinco niños, en papel o en una maqueta, con permiso de sus padres.

- `docs/05-prototipo/guia-prueba.md`: tareas, preguntas y qué observar.
- `docs/05-prototipo/resultados.md`: hallazgos y cambios, sin datos de los niños.

### Etapa 6. Arquitectura

Se comparan Kotlin con Jetpack Compose, Godot, Unity y Flutter.

- `docs/06-arquitectura/tecnologia.md`: comparación y elección razonada.
- `docs/06-arquitectura/arquitectura.md`: módulos, flujo de datos y uso sin conexión.
- `docs/06-arquitectura/formato-contenido.md`: datos de una lección, para añadir lecciones sin tocar el código.
- `docs/06-arquitectura/privacidad.md`: qué se guarda y qué nunca se recoge.
- `docs/06-arquitectura/pruebas.md`: qué se prueba y cómo.

### Etapa 7. Codificación

La planeación entrega `docs/07-tareas/`, con tareas pequeñas que dicen qué leer, qué construir y cómo comprobarlo. El orden de construcción es:

1. Base del proyecto que abre en un teléfono.
2. Una lección completa, con arte y sonido casi finales.
3. M01 completo y zona de padres.
4. Resto del contenido, módulo por módulo.

### Etapa 8. Pruebas y publicación

La planeación entrega `docs/08-publicacion/lista-control.md`: revisión doctrinal final, pruebas con familias, política de privacidad, ficha de la tienda y mantenimiento.

## Requisitos externos

Consultados el 31 de diciembre de 2026. Las reglas de Google Play cambian con frecuencia: comprobarlas de nuevo en las etapas 6 y 8.

| Requisito | Qué exige | Etapa |
| --- | --- | --- |
| [Aprobación eclesiástica](https://www.vatican.va/archive/cod-iuris-canonici/esp/documents/cic_libro3_cann822-832_sp.html) | El canon 827 pide la aprobación del Ordinario del lugar para escritos de formación catequética. La diócesis debe decir si alcanza a una aplicación | 1 y 8 |
| [Textos bíblicos](https://www.vatican.va/archive/cod-iuris-canonici/esp/documents/cic_libro3_cann822-832_sp.html) | El canon 825 pide traducciones aprobadas. Los derechos de cada traducción están en `docs/01-doctrina/fuentes.md` | 1 |
| [Política de familias de Google Play](https://support.google.com/googleplay/android-developer/answer/9893335?hl=en) | Si es solo para niños: sin ubicación, sin identificadores del dispositivo y sin componentes no aptos para niños. Exige política de privacidad | 6 y 8 |
| [Versión de Android](https://developer.android.com/google/play/requirements/target-sdk) | Las aplicaciones nuevas apuntan a Android 16 (API 36) o superior desde el 31 de agosto de 2026 | 6 |
| [Prueba cerrada](https://support.google.com/googleplay/android-developer/answer/14151465?hl=en) | Las cuentas personales creadas después del 13 de noviembre de 2023 necesitan 12 probadores durante 14 días seguidos | 8 |
| [Verificación de desarrolladores](https://developer.android.com/blog/posts/android-developer-verification-2027.md) | Verificación de identidad y registro de aplicaciones en el resto del mundo desde enero de 2027 | 8 |
