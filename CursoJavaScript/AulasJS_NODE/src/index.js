// Variáveis
/*
var -> variável global
cons -> constante dentro do escopo de bloco
let -> variável dentro do escopo de bloco
*/

// const meuNome = 'Caio Eduardo'

// console.log(meuNome)

// let idade = 10
// console.log(idade)

// idade = 15
// console.log(idade)


/*
Objetos -> semelhante a dicionário no py

const <nome> = {
    <chave>: 'valor'
}
*/

// const player = {
//     //propriedade
//     nickname : 'CEMRN',
//     name : "Caio Eduardo",
//     //metódo
//     present(){
//         console.log("Hello, my name is " + this.nickname)
//     }

// }

// //adição de propriedade
// player.health = 20
// player.isDead = false


// console.log(player.nickname)
// console.log(player['name'])
// player.present()

// console.log("Dentro do For:")

// for (const prop in player){
//     console.log(prop)
// }

// //Objeto dentro de Objeto

// const computer = {
//     motherboard : "B550A",
//     cpu : 'AMD 7 5700X',
//     font :{
//         potency : '800w',
//         model : 'Mach1'
//     },
//     ram : [{model:'CUSU', frequency: 3200}, {model:'HyperX', frequency: 4800}]
// }

// console.log(computer.font.model)
// console.log(computer.ram[0])
// console.log(computer.ram[1].frequency)

/*
Módulos
*/

//forma de importação usando o type CommonJs definida no package.json
// const math = require("./AulasJS_NODE/functions/math")
// console.log(math.sum(1,2))
// console.log(math.sub(2,3))

//forma de importação usando o type modules definida no package.json
// import {sum, sub, potency, mult} from "./AulasJS_NODE/functions/math.js"

// console.log(sum(1,2))
// console.log(sub(4,6))
// console.log(potency(2,2))

//forma de importação direta do arquivo
// import "./hello.js"


/*
Bibliotecas
https://www.npmjs.com/package/package
*/

//personalização de texto
// import chalk from 'chalk';
// //personalização de prompt
// import { intro, text, outro } from '@clack/prompts';

// console.log(chalk.blue.underline.bold("Caio"))
// console.log(chalk.bgGreen("Caio"))


// // Função Assincrona
// async function main() {
//     intro(chalk.green("Bem Vindo"))

//     const nome = await text({message: "Qual é seu o seu nome?"})

//     outro(`Olá ${nome}`)
// }
// main()


/*
Scripts
*/
console.log('caio')

console.log(process.env.ACCOUNT_EMAIL)
console.log(process.env.PASS_EMAIL)