const prompt = require("prompt-sync")()

// SISTEMA DE RENDIMENTO ESCOLAR
// 2 - INFORMAÇÕES DO ESTUDANTE (OBJETO)
const aluno = {
    nome: prompt("Digite o nome do aluno: "),
    turma: prompt("Digite a turma: ")
}

// 3 - REGISTRO DAS MATÉRIAS (ARRAY DE OBJETOS)
const materias = [
    {
        nome: "Matemática",
        notas: [],
        media: 0,
        situacao: "",
        rendimento: ""
    },
    {
        nome: "Biologia",
        notas: [],
        media: 0,
        situacao: "",
        rendimento: ""
    }
];

// 4 - CADASTRO DAS NOTAS (FOR)
for (let i = 0; i < materias.length; i++) {

    console.log("\nCadastro de notas de " + materias[i].nome)

    for (let j = 0; j < 3; j++) {

        let nota = Number(
            prompt("Digite a nota " + (j + 1) + ": ")
        );

        while (isNaN(nota) || nota < 0 || nota > 10) {
            console.log("Nota inválida! Digite uma nota de 0 a 10.")

            nota = Number(
                prompt("Digite novamente a nota: ")
            );
        }

        materias[i].notas.push(nota)
    }
}

// 5 - FUNÇÃO PARA CALCULAR A MÉDIA (FUNCTION + FOR)
function calcularMedia(notas) {

    let soma = 0

    for (let i = 0; i < notas.length; i++) {
        soma += notas[i]
    }

    return soma / notas.length
}

// 6 - FUNÇÃO PARA VERIFICAR A SITUAÇÃO (IF E ELSE)
function verificarSituacao(media) {

    if (media >= 6) {
        return "Aprovado"
    } else {
        return "Reprovado"
    }
}

// 7 - FUNÇÃO PARA VERIFICAR O RENDIMENTO (SWITCH)
function verificarRendimento(media) {

    switch (true) {

        case (media >= 8):
            return "Excelente rendimento"

        case (media >= 6):
            return "Bom rendimento"

        case (media >= 5):
            return "Rendimento regular"

        default:
            return "Rendimento baixo"
    }
}

// 8 - PROCESSAMENTO DAS MATÉRIAS (WHILE)
let contador = 0

while (contador < materias.length) {

    materias[contador].media =
        calcularMedia(materias[contador].notas)

    materias[contador].situacao =
        verificarSituacao(materias[contador].media)

    materias[contador].rendimento =
        verificarRendimento(materias[contador].media)

    contador++
}

// 9 - VERIFICAÇÃO DE NOTAS BAIXAS (IF E ELSE)
let mensagem;
let encontrouNotaBaixa = false;

for (let i = 0; i < materias.length; i++) {

    if (materias[i].media < 6) {
        encontrouNotaBaixa = true;
    }
}

if (encontrouNotaBaixa) {
    mensagem = "Atenção! Existe uma matéria abaixo da média mínima.";
} else {
    mensagem = "Parabéns! Todas as matérias estão acima da média.";
}

// 10 - EXIBIÇÃO DO RESUMO DO ALUNO
let resumo = `
========================================
       SISTEMA DE RENDIMENTO ESCOLAR
========================================

Aluno: ${aluno.nome}
Turma: ${aluno.turma}

`;

for (let i = 0; i < materias.length; i++) {

    resumo += `
----------------------------------------
${materias[i].nome}

Nota 1: ${materias[i].notas[0]}
Nota 2: ${materias[i].notas[1]}
Nota 3: ${materias[i].notas[2]}

Média: ${materias[i].media.toFixed(2)}
Situação: ${materias[i].situacao}
Rendimento: ${materias[i].rendimento}

`;
}

resumo += `
----------------------------------------
Mensagem: ${mensagem}

========================================
`;

console.log(resumo);
