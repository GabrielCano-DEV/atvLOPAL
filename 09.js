const prompt = require('prompt-sync')();

    let numero = prompt(`Você deseja exibir a tabuada de qual número? `)
            for(let contador = 0; contador <=10; contador++){
                console.log(`${numero} x ${contador} = ${numero * contador}`)
            }