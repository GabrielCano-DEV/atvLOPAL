    const prompt = require('prompt-sync')();

    const salario = parseFloat(prompt(`Informe o seu salário: `))
    const aumento = (salario * 1.15)
    console.log(`O seu salário com o aumento de 15% é = ${aumento.toFixed(2)}`)