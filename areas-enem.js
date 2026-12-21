/* Matérias do ENEM por área (Matriz de Referência do INEP).
   Lista única usada pelo portal (cartões) e pela tela Montar prova (botões de matéria).
   Cada matéria: [nome exibido, ícone, cor]. O nome é o mesmo
   da coleção materias do Firestore. */
window.AREAS_ENEM = [
  { nome: "Linguagens, Códigos e suas Tecnologias", materias: [
    ["Português", "portugues", "violet"], ["Literatura", "literatura", "violet"], ["Inglês", "ingles", "blue"],
    ["Espanhol", "espanhol", "blue"], ["Artes", "artes", "violet"], ["Educação Física", "educacaoFisica", "blue"],
    ["Tecnologias da Informação e Comunicação", "tecnologia", "navy"],
  ] },
  { nome: "Redação", materias: [["Redação", "redacao", "orange"]] },
  { nome: "Ciências Humanas e suas Tecnologias", materias: [
    ["História", "historia", "brown"], ["Geografia", "geografia", "teal"], ["Filosofia", "filosofia", "brown"], ["Sociologia", "sociologia", "teal"],
  ] },
  { nome: "Ciências da Natureza e suas Tecnologias", materias: [
    ["Biologia", "biologia", "green"], ["Química", "quimica", "green"], ["Física", "fisica", "green"],
  ] },
  { nome: "Matemática e suas Tecnologias", materias: [
    ["Matemática", "matematica", "orange"],
  ] },
];
