---
etapa: 3
estado: aprobado
fecha: 2026-12-31
depende_de: [docs/03-juego/recorrido.md, docs/03-juego/mecanicas.md]
---
# Pantallas y navegación

| Id | Pantalla | Contenido | Sale hacia |
| --- | --- | --- | --- |
| S01 | Portada | Título y botón para empezar | S02 o S03 |
| S02 | Primer uso | Para el adulto: qué es el juego, qué no guarda y modo de lectura | S04 |
| S03 | Perfiles | Hasta cuatro peregrinos por teléfono | S04 o S05 |
| S04 | Crear peregrino | Avatar y apodo opcional | S05 |
| S05 | Mapa | Lugares, estado y siguiente paso | S06, S08, S09, S10 o S03 |
| S06 | Lección | Los ocho momentos, avance y pausa | S05 o S07 |
| S07 | Cierre de lección | Idea central, estampa y gesto en familia | S05 |
| S08 | Álbum | Estampas y su frase | S05 |
| S09 | Rincón de oración | Oraciones ya aprendidas, con texto y voz | S05 |
| S10 | Puerta para adultos | Operación que un niño de N1 no suele resolver | S11 o S05 |
| S11 | Zona de padres | Progreso, conversación, límites, perfiles, fuentes y privacidad | S05 |

## Recorrido

```mermaid
flowchart LR
  S01 --> S02 --> S04 --> S05
  S01 --> S03 --> S05
  S03 --> S04
  S05 --> S06 --> S07 --> S05
  S05 --> S08 --> S05
  S05 --> S09 --> S05
  S05 --> S10 --> S11 --> S05
  S05 --> S03
```

## Reglas

- Desde el mapa se llega a cualquier parte con un toque.
- El botón atrás de Android vuelve a la pantalla anterior. En S06 abre la pausa.
- La pausa ofrece seguir, repetir el momento y volver al mapa. El avance se guarda al completar cada momento.
- Si entra una llamada o se cierra la aplicación, la lección continúa en el mismo momento.
- S06 muestra ocho puntos de avance, sin números ni porcentaje.
- Ninguna pantalla del niño tiene enlaces a internet, compras ni publicidad.
- El primer uso se puede completar sin adulto; los ajustes quedan en «Con voz» y sin límite de tiempo.

## Zona de padres

| Sección | Qué permite |
| --- | --- |
| Avance | Lecciones terminadas y objetivos por reforzar, sin notas |
| Para conversar | Pregunta y guía de un minuto de cada lección terminada |
| Ajustes | Voz, música, tamaño de letra y límite diario |
| Perfiles | Editar o borrar un peregrino, con confirmación |
| Doctrina | Fuentes de cada lección y nombre del revisor, si lo autoriza |
| Privacidad | Qué se guarda, dónde y cómo borrarlo |

S10 usa una multiplicación de dos cifras, distinta cada vez. Tres fallos devuelven al mapa. No es una medida de seguridad fuerte: solo evita entradas por accidente, y por eso la zona no muestra nada íntimo.

## Estados especiales

- **Primer día:** el mapa muestra un solo lugar activo y el guía lo señala.
- **Límite diario alcanzado:** termina la lección en curso y después propone descansar. El rincón de oración sigue abierto.
- **Todo terminado:** quedan el cierre del módulo, los repasos y la repetición libre.
- **Sin sonido:** todo el texto está visible y el juego se entiende igual.
