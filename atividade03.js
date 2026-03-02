const leia = require('readline-sync');

let salarioBruto = leia.questionFloat("Salário Bruto: ");
let adicionalNoturno = leia.questionFloat("Adicional Noturno: ");
let horasExtras = leia.questionFloat("Horas Extras: ");
let descontos = leia.questionFloat("Descontos: ");

let salarioLiquido = salarioBruto + adicionalNoturno + (horasExtras * 5) - descontos;

console.log(salarioLiquido);

