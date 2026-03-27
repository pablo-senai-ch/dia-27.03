const prompt = require("prompt-sync")();
// let notas = [];

// notas.push(5);
// notas.push(10);

// // console.log(notas[1])


// let soma = 0;


// for(let i = 0; i < notas.length; i++){
//     soma += notas[i];
// }
// let media = soma / notas.length;

// console.log(media);


// let pessoas = [
//     {nome : "eudardo" , idade : 20},
//     {nome : "Felipe" , idade : 20},
//     {nome : "Ivane" , idade : 20},
//     {nome : "Pietro" , idade : 20}
// ];

// function mostrarNome() {
//     console.log(pessoas[2].nome);
// }

// mostrarNome();
//  frutas.push("ameixa");
//  console.log(frutas);
//  frutas.pop();
//  frutas.shift();
//  frutas.unshift();

//  let pessoa = {
//     nome : "Diogo",
//     idade : 19,
//     carro : "ford-fox"
//  };

//  for (let chave in pessoa){
//     console.log(chave)
//     console.log(pessoa[chave])
//  }

// ///////////////////////////// 1 /////////////////////
// const taboada = {
//     numero: 0,
//     resultados: [] // 👈 array pra guardar a tabuada
// };

// let numero = parseFloat(prompt("Insira um número e descubra sua tabuada"));
// taboada.numero = numero;

// for (let i = 0; i <= 10; i++) {
//     let resultado = taboada.numero * i;

  
//     taboada.resultados.push(resultado);

//     console.log(taboada.numero + " x " + i + " = " + resultado);
// }

// console.log("Array completo:", taboada.resultados);

// ///////////////////////////// 2 ///////////////////////////




let numeros = [1 , 2 ,3 ,4 ,5 ,6 ,7,8,9,10];


for(let i = 0; i < numeros.lenght; i++){
    if(numeros[i] % 2 === 0)
    {
        console.log("os numeros são pares" + numeros[i])
    }
    else{
        console.log("nao são pares")
    }
}