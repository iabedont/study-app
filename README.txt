Study App - Quiz modular

Estructura:
- index.html: interfaz
- app.js: logica del quiz (modos, examen, repaso, progreso)
- questions.js: banco de preguntas (window.quizData)

Formato de pregunta:
{
  question: "Texto de la pregunta",
  options: ["A", "B", "C"],
  answer: "A",
  category: "Nombre de categoria"
}

Como agregar mas preguntas:
1) Abre questions.js
2) Agrega objetos al arreglo window.quizData
3) Respeta exactamente los nombres: question, options, answer, category
4) Guarda y vuelve a compilar la app Android

Notas:
- startQuiz(mode, startIndex) y quickStart(mode, startIndex) estan expuestas para integracion con MainActivity.
- Modos disponibles: practice, exam, review.
