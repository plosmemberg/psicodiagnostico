/* Psicodiagnóstico Aplicado (UFLO 2026): la app, sus unidades y los autores que firman las ideas. */
var CURSO = window.CURSO = {
  version: '1.3.0',
  app: {
    id: 'psicodiagnostico-estudio',
    nombre: 'Psicodiagnóstico Aplicado',
    corto: 'Psicodiag.',
    materia: 'Psicodiagnóstico Aplicado',
    descripcion: 'Estudiá Psicodiagnóstico Aplicado con el mapa de cada unidad a la vista y preguntas mientras leés.',
    nota: 'Contenido: «Apuntes integrados para el examen final», UFLO 2026 (cátedra Lazzeri). Sin las secciones que el apunte marca como «No es material de cátedra».'
  },
  autores: {
    fb: { name: 'Rocío Fernández-Ballesteros', short: 'Fernández-Ballesteros' },
    popper: { name: 'Karl Popper', short: 'Popper' },
    contini: { name: 'Norma Contini', short: 'Contini' },
    moreno: { name: 'Carmen Moreno Rosset', short: 'Moreno Rosset' },
    sadock: { name: 'Benjamin Sadock', short: 'Sadock' },
    kahneman: { name: 'Kahneman y Tversky', short: 'Kahneman y Tversky' },
    alonso: { name: 'Jesús Alonso Tapia', short: 'Alonso Tapia' },
    ibanez: { name: 'Ibáñez Aguirre', short: 'Ibáñez Aguirre' },
    lunazzi: { name: 'Helena Lunazzi', short: 'Lunazzi' },
    lalli: { name: 'Pérez Lalli', short: 'Pérez Lalli' },
    lichtenberg: { name: 'Lichtenberg y colaboradores', short: 'Lichtenberg' },
    albajari: { name: 'Albajari y Mames', short: 'Albajari y Mames' },
    esbec: { name: 'Esbec', short: 'Esbec' },
    echeburua: { name: 'Echeburúa, De Corral y Amor', short: 'Echeburúa' },
    klopfer: { name: 'Klopfer', short: 'Klopfer' },
    cattaneo: { name: 'Cattaneo', short: 'Cattaneo' },
    catedra: { name: 'La cátedra', short: 'La cátedra' }
  },
  zonas: [
    { id: 'z1', num: 1, file: 'content/zona1.js', title: '¿Cuáles son los fundamentos epistemológicos y teóricos de la EP?', idea: 'La EP es una ciencia aplicada: usa el método hipotético-deductivo, se apoya en modelos teóricos, tiene objetivos y ámbitos, y la regulan leyes y principios éticos.' },
    { id: 'z2', num: 2, file: 'content/zona2.js', title: '¿Cuáles son los fundamentos metodológicos y técnicos de la EP?', idea: 'Un proceso en cuatro fases guiado por las GAP: se recoge información, se formulan hipótesis sobre variables, se contrastan con instrumentos con garantías y se comunica.' },
    { id: 'z3', num: 3, file: 'content/zona3.js', title: '¿Cómo diseñar un proceso de EP en la práctica profesional?', idea: 'Diseñar es decidir: según demanda, ámbito y modelo se eligen variables e instrumentos, se integra cuidando la inferencia y se controla el propio razonamiento.' },
    { id: 'z4', num: 4, file: 'content/zona4.js', title: '¿Cómo comunicar los resultados de un proceso evaluativo?', idea: 'Todo proceso termina comunicando: un informe científico, comprensible y útil, adaptado a quien lo recibe.' }
  ],
  /* En la ronda de un tema entran solo preguntas de ese tema (pedido del 9/12/2026): lo de otros temas se junta
     recién en la integradora de la unidad y en el repaso final. */
  /* Rondas cortas (pedido del 9/12/2026): 10 preguntas por tema y se repite al segundo error («2 vidas»).
     Las de cierre (la unidad y la materia) son de 15, con 3 errores: `cierre` es una regla del motor local. */
  reglas: { deAntes: 0, slots: 10, rondaMax: 10, errores: 2, cierre: 15 },
  data: {},
  addZona: function (d) { this.data[d.id] = d; }
};
