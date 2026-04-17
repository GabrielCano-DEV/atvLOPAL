    const prompt = require('prompt-sync')();

    let ano = prompt(`Digite o seu ano de nascimento: `)
    const idade = ( 2026 - ano)
    if(idade >=18){
        console.log(`Você atingiu a maioridade!`)
    } else{
        console.log(`Você é menor de idade...`)
    }