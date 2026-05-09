# Manual breve de uso — Code Quest 8-Bit

## Requisitos

- Navegador moderno (Chrome, Firefox, Safari, Edge).
- No hace falta instalar nada: es una página estática.

## Cómo abrir el juego

**Alumnos:** abre solo `index.html` (doble clic o arrastrar al navegador). Verás la pantalla de inicio con el botón **Iniciar**; no hay acceso al panel docente desde ahí.

**Docentes:** abre `docente.html` en el mismo navegador. Ahí está el banco de preguntas con soluciones y un enlace **Ir al juego (alumnos)** que lleva a `index.html`.

Opcional: sirve la carpeta con un servidor local si tu entorno lo exige (por políticas de archivos locales).

## Pantallas

### Inicio (alumnos, `index.html`)

- Lee la explicación breve.
- **Iniciar**: comienza la partida con 3 vidas y una ronda de 10 preguntas elegidas al azar del banco.

### Panel docente (`docente.html`)

- Listado completo de preguntas con la respuesta correcta (solo consulta, sin puntuación).

### Pregunta

- **Nivel**: progreso actual (ej. 3/10).
- **Vidas**: corazones llenos o vacíos.
- **Puntos**: suma acumulada (+10 por acierto).
- Tras elegir una opción aparece un mensaje de acierto o error y, tras un momento, pasa a la siguiente pregunta o al resultado.

### Resultado

- **Victoria**: completaste todas las preguntas de la ronda con al menos una vida.
- **Game over**: perdiste las 3 vidas antes de terminar.
- **Jugar de nuevo**: vuelve al inicio.

## Dudas resueltas para el cliente (propuesta implementada)

| Pregunta | Respuesta en esta versión |
|----------|---------------------------|
| ¿Qué puede hacer el usuario docente? | Abrir `docente.html` y consultar el banco completo con tema, enunciado y respuesta correcta. |
| ¿Cuántas preguntas correctas para ganar? | Debes **completar las 10 preguntas de la ronda** (todas del intento actual) sin quedarte sin vidas. No basta un número fijo de aciertos parciales: hay que llegar al final de la ronda. |

Si más adelante se define otro criterio (por ejemplo 8 aciertos mínimos o panel para editar preguntas), se puede ajustar la lógica en `js/game.js`.
