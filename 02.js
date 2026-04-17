    const prompt = require('prompt-sync')();

    const anos = parseInt(prompt(`Digite quantos anos você tem: `))
    const dias = (anos * 365)
    console.log(`Sua idade em dias é: ${dias}`)