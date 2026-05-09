/**
 * Banco de preguntas — programación básica (ES).
 * Cada ítem: tema, pregunta, opciones[], correctIndex (0-based).
 * Preguntas de salida: pseudocódigo tipo Python (print, indentación).
 */
window.QUESTION_BANK = [
  {
    topic: "variables",
    question: "¿Qué es una variable en programación?",
    options: [
      "Un valor fijo que nunca cambia",
      "Un nombre que guarda un dato en memoria",
      "Solo un número entero",
      "Un tipo de error del compilador",
    ],
    correctIndex: 1,
  },
  {
    topic: "variables",
    question:
      'En muchos lenguajes, ¿qué hace la asignación `x = x + 1` si `x` valía 5?',
    options: ["Deja x en 5", "Produce error siempre", "x pasa a valer 6", "x pasa a valer 51"],
    correctIndex: 2,
  },
  {
    topic: "condicionales",
    question: "¿Para qué sirve principalmente un if / else?",
    options: [
      "Repetir código un número fijo de veces",
      "Elegir qué código ejecutar según una condición",
      "Declarar funciones",
      "Importar librerías",
    ],
    correctIndex: 1,
  },
  {
    topic: "condicionales",
    question:
      "Si `edad >= 18` es verdadero, ¿qué estructura permite ejecutar un bloque solo en ese caso?",
    options: ["while", "if", "for", "break"],
    correctIndex: 1,
  },
  {
    topic: "ciclos",
    question: "¿Cuál de estos es típicamente un ciclo con contador (ej. i = 0..n-1)?",
    options: ["if", "for", "switch", "try"],
    correctIndex: 1,
  },
  {
    topic: "ciclos",
    question: "¿Qué riesgo hay si la condición de un while nunca se vuelve falsa?",
    options: [
      "El programa compila mal",
      "Bucle infinito",
      "Solo se ejecuta una vez",
      "Se borra la variable",
    ],
    correctIndex: 1,
  },
  {
    topic: "funciones",
    question: "¿Qué es una función en programación?",
    options: [
      "Un comentario largo",
      "Un bloque reutilizable con nombre que puede recibir parámetros y devolver un valor",
      "Solo una variable global",
      "Un archivo de imagen",
    ],
    correctIndex: 1,
  },
  {
    topic: "funciones",
    question:
      "Si una función `suma(a, b)` devuelve `a + b`, ¿qué representan `a` y `b`?",
    options: ["Bucles", "Parámetros de entrada", "Palabras reservadas del sistema", "Errores"],
    correctIndex: 1,
  },
  {
    topic: "variables",
    question: "¿Qué distingue comúnmente `=` de `==` en muchos lenguajes?",
    options: [
      "Son siempre lo mismo",
      "`=` asigna; `==` compara igualdad",
      "`==` solo sirve para texto",
      "`=` solo compara números",
    ],
    correctIndex: 1,
  },
  {
    topic: "condicionales",
    question: "¿Qué operador lógico exige que ambas condiciones sean verdaderas?",
    options: ["OR (||)", "AND (&&)", "NOT (!)", "XOR siempre"],
    correctIndex: 1,
  },
  {
    topic: "ciclos",
    question: "En un for típico, ¿qué parte suele incrementar el contador?",
    options: ["Solo el cuerpo del bucle", "La expresión de actualización (tercera parte)", "El else", "El return"],
    correctIndex: 1,
  },
  {
    topic: "funciones",
    question: "¿Qué hace `return` dentro de una función?",
    options: [
      "Imprime en consola siempre",
      "Termina la función y opcionalmente entrega un valor al llamador",
      "Declara una variable global",
      "Inicia un bucle",
    ],
    correctIndex: 1,
  },
  {
    topic: "variables",
    question:
      "¿Qué imprimiría este código?\n\na = 2\nb = 3\nprint(a + b)",
    options: ["5", "23", "6", "a + b"],
    correctIndex: 0,
  },
  {
    topic: "variables",
    question:
      "¿Qué imprimiría este código?\n\nn = 10\nn = n - 7\nprint(n)",
    options: ["3", "17", "10", "-7"],
    correctIndex: 0,
  },
  {
    topic: "variables",
    question: '¿Qué imprimiría este código?\n\nmsg = "hola"\nprint(msg)',
    options: ["hola", "msg", '"hola"', "0"],
    correctIndex: 0,
  },
  {
    topic: "condicionales",
    question:
      "¿Qué imprimiría este código?\n\nx = 8\nif x > 5:\n    print(\"grande\")\nelse:\n    print(\"chico\")",
    options: ["grande", "chico", "8", "No imprime nada"],
    correctIndex: 0,
  },
  {
    topic: "condicionales",
    question:
      "¿Qué imprimiría este código?\n\nn = 2\nif n == 5:\n    print(\"A\")\nelse:\n    print(\"B\")",
    options: ["B", "A", "n", "2"],
    correctIndex: 0,
  },
  {
    topic: "condicionales",
    question:
      "¿Qué imprimiría este código?\n\na = 3\nb = 3\nif a == b:\n    print(\"igual\")\nelse:\n    print(\"distinto\")",
    options: ["igual", "distinto", "3", "a == b"],
    correctIndex: 0,
  },
  {
    topic: "ciclos",
    question:
      "¿Qué imprimiría este código?\n\ntotal = 0\nfor i in range(3):\n    total = total + 1\nprint(total)",
    options: ["3", "0", "6", "2"],
    correctIndex: 0,
  },
  {
    topic: "ciclos",
    question:
      "¿Qué imprimiría este código?\n\ns = \"\"\nfor letra in [\"x\", \"y\"]:\n    s = s + letra\nprint(s)",
    options: ["xy", "x y", "2", "letra"],
    correctIndex: 0,
  },
  {
    topic: "ciclos",
    question:
      "¿Qué imprimiría este código?\n\nc = 0\nwhile c < 2:\n    c = c + 1\nprint(c)",
    options: ["2", "0", "1", "3"],
    correctIndex: 0,
  },
  {
    topic: "funciones",
    question:
      "¿Qué imprimiría este código?\n\ndef doble(n):\n    return n * 2\nprint(doble(4))",
    options: ["8", "4", "24", "doble"],
    correctIndex: 0,
  },
  {
    topic: "variables",
    question:
      "¿Qué imprimiría este código?\n\na = \"7\"\nb = \"3\"\nprint(a + b)",
    options: ["73", "10", "21", "7 + 3"],
    correctIndex: 0,
  },
];
