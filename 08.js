const prompt = require('prompt-sync')();

    const senha = 2094
    let senha1 = prompt(`Digite a senha: `)
    if(senha1 == senha){
        console.log(`Acesso concedido!`)

    } else{
        console.log(`Acesso Negado`)
    }