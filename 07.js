    const prompt = require('prompt-sync')();

    const estudante = prompt(`Você é estudante? `)
    const idade = parseInt(prompt(`Digite a sua idade: `))

    if(estudante == "Sim" || estudante == "SIM" || estudante == "sim" || idade >= 60){

        console.log(`Você ganhará o desconto!`)

        } else{
            console.log(`Você não irá ganhar o desconto...`)
        }