const leia = require('readline-sync');

let salario = 10000.00;
let abono = 1000.00;
let novo_salario = 11000.00;

salario = leia.questionInt('Digite o salário: ');
abono = leia.questionInt('Digite o abono: ');
novo_salario = leia.questionInt(salario + abono);

console.log(novo_salario)

