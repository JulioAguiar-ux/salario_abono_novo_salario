const leia = require('readline-sync');



 let nota1 = leia.questionFloat("digite a nota1:  ");
 let nota2 = leia.questionFloat("digite a nota2:  ");
 let nota3 = leia.questionFloat("digite a nota3:  ");
 let nota4 = leia.questionFloat("digite a nota 4:  ");

let media_final = (nota1 + nota2 + nota3 + nota4) / 4
console.log(media_final)