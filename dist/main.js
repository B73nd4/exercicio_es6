"use strict";

var listaAlunos = [{
  aluno: "Morty",
  nota: 3
}, {
  aluno: "Summer",
  nota: 6
}, {
  aluno: "Rick",
  nota: 10
}, {
  aluno: "Beth",
  nota: 8.9
}, {
  aluno: "Jerry",
  nota: 5.7
}];
var alunosNaMedia = function alunosNaMedia(lista) {
  return lista.filter(function (a) {
    return a.nota >= 6;
  });
};
console.log(alunosNaMedia(listaAlunos));

//https://www.geeksforgeeks.org/javascript/how-to-filter-an-array-of-objects-in-es6/