"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const alunos = [
    {
        nome: "Carlos",
        cursos: ["Front-end", "UX/UI"],
        idade: 27,
    },
    {
        nome: "Ana",
        cursos: ["Front-end", "Python"],
        idade: 23,
    }
];
alunos.push({
    nome: "Julia",
    cursos: ["Front-end", "Python"],
    idade: 29
});
const novoAluno = {
    nome: "Lucas",
    idade: 32,
};
function exibeAluno(aluno) {
    console.log(aluno.nome);
}
//# sourceMappingURL=tipos_costumizados.js.map