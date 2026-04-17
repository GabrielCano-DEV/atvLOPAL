const prompt = require('prompt-sync')();

const numero = parseInt(prompt(`Digite o número que deseja calcular o fatorial: `))
let resultado = 1

for(let contador = 1; contador <= numero; contador++){
    resultado *= contador
}

console.log(`O fatorial de ${numero} é: ${resultado}`)