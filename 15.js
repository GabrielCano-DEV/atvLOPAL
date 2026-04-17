const prompt = require('prompt-sync')();

        const quantidadeNotas = parseInt(prompt('Quantas notas você quer inserir? '));

        let soma = 0;
             for (let i = 1; i <= quantidadeNotas; i++) {
        
                let nota = parseFloat(prompt(`Digite a ${i} nota: `));

                soma += nota;
        }

                    if (quantidadeNotas > 0) {
                    let media = soma / quantidadeNotas;
                    console.log(`A média das ${quantidadeNotas} notas é: ${media.toFixed(2)}`);
                } else {
                    console.log('Nenhuma nota foi inserida para calcular a média.');
                }