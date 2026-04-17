const prompt = require('prompt-sync')();

const faltas = parseInt(prompt(`Digite a sua frequência: `))
const notaF = parseFloat(prompt(`Digite a sua nota final: `))

        if (notaF >= 7) {
            if (faltas >= 75) {
                console.log("Você está aprovado!")
                }else{
                console.log(`Você está reprovado...`)
                 }
                    } else {
                        console.log(`Você está reprovado...`)
        }
