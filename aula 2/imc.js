/*
Criar uma calculadora de imc, onde o usuario deve preencher seu peso,altura e nome.

deverá mostrar no console.log apenas o imc do usuário
*/

let peso, altura, nome, imc;

nome = "Isaque"
peso = 70
altura = 1.40
imc = peso / altura**2
console.log(` ${nome} seu imc é de ${imc.toFixed(2)}`)
if(imc <= 18.5){
    console.log(` Você está muito magro \n Se alimente mais e saúdavel`)
} else if( imc > 18.5 && imc <= 24.9){
    console.log(` Você está no peso ideal \n Continue se alimentando bem!`)
} else if( imc > 25 && imc <=29.9){
    console.log(` Você está com sobrepeso \N Tente se alimentar um pouco menos e coma saúdavel.`)
} else if( imc > 30 && imc <=39.9){
    console.log(` Você está obeso \n Procure a ajuda de um especialista.`)
} else {
    console.log(` Obesidade grave \n Risco de vida, procure ajuda o quanto antes!`)
}

