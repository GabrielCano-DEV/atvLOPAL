const prompt = require('prompt-sync')();


            let soma = 0
            let repetir = true
                while(repetir == true){
                    const pergunta = parseFloat(prompt(`Digite o número: `))
                    if(pergunta != 0 ){
                    soma += pergunta
                    }else{
                    repetir = false
            } 

            }

            console.log(`${soma}`)