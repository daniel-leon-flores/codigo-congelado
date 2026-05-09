export interface Question {
  id: number
  question: string
  options: string[]
  correctAnswer: number
  topic: string
}

export const questions: Question[] = [
  {
    id: 1,
    question: "¿Qué es una variable en programación?",
    options: [
      "Un valor que nunca cambia",
      "Un espacio en memoria para almacenar datos",
      "Una función matemática",
      "Un tipo de bucle"
    ],
    correctAnswer: 1,
    topic: "Variables"
  },
  {
    id: 2,
    question: "¿Cuál de los siguientes es un tipo de dato primitivo?",
    options: [
      "Array",
      "Object",
      "String",
      "Function"
    ],
    correctAnswer: 2,
    topic: "Tipos de datos"
  },
  {
    id: 3,
    question: "¿Qué estructura de control se usa para tomar decisiones?",
    options: [
      "for",
      "while",
      "if-else",
      "function"
    ],
    correctAnswer: 2,
    topic: "Condicionales"
  },
  {
    id: 4,
    question: "¿Cuál es el propósito de un bucle 'for'?",
    options: [
      "Declarar variables",
      "Repetir código un número determinado de veces",
      "Crear funciones",
      "Importar módulos"
    ],
    correctAnswer: 1,
    topic: "Ciclos"
  },
  {
    id: 5,
    question: "¿Qué es una función en programación?",
    options: [
      "Un tipo de variable",
      "Un bloque de código reutilizable",
      "Un operador matemático",
      "Un tipo de dato"
    ],
    correctAnswer: 1,
    topic: "Funciones"
  },
  {
    id: 6,
    question: "¿Qué valor representa 'true' o 'false'?",
    options: [
      "Number",
      "String",
      "Boolean",
      "Array"
    ],
    correctAnswer: 2,
    topic: "Tipos de datos"
  },
  {
    id: 7,
    question: "¿Cuál es la diferencia entre '==' y '===' en JavaScript?",
    options: [
      "No hay diferencia",
      "'===' compara valor y tipo, '==' solo valor",
      "'==' compara valor y tipo, '===' solo valor",
      "Ambos comparan solo tipos"
    ],
    correctAnswer: 1,
    topic: "Condicionales"
  },
  {
    id: 8,
    question: "¿Qué bucle se ejecuta al menos una vez?",
    options: [
      "for",
      "while",
      "do-while",
      "foreach"
    ],
    correctAnswer: 2,
    topic: "Ciclos"
  },
  {
    id: 9,
    question: "¿Cómo se declara una constante en JavaScript?",
    options: [
      "var nombre",
      "let nombre",
      "const nombre",
      "constant nombre"
    ],
    correctAnswer: 2,
    topic: "Variables"
  },
  {
    id: 10,
    question: "¿Qué retorna una función que no tiene 'return'?",
    options: [
      "0",
      "null",
      "undefined",
      "false"
    ],
    correctAnswer: 2,
    topic: "Funciones"
  }
]
