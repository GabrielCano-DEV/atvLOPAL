    const prompt = require('prompt-sync')();

    let n1 = parseFloat(prompt(`Digite a sua primera nota: `))
    let n2 = parseFloat(prompt(`Digite a sua segunda nota: `))
    const media = (n1 + n2) / 2
    console.log(`Sua média é ${media}`)