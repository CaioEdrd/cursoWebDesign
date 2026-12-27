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

// console.log('caio')

// console.log(process.env.ACCOUNT_EMAIL)
// console.log(process.env.PASS_EMAIL)


/*
Classes
*/

// class Person{
//     //objeto statico
//     static people = [];
//     //atributos privados
//     #name;
//     #age;
//     #money=0;
//     constructor(name, age){
//         this.#name = name;
//         this.#age = age;
//         Person.people.push(this);
//     }
//     intro(){
//         return `meu nome é ${this.#name} e tenho ${this.#age} anos`
//     }
//     getName(){
//         return this.#name
//     }
//     getAge(){
//         return this.#age
//     }
//     setName(value){
//         this.#name = value
//     }
//     getMoney(){
//         return this.#money
//     }
//     setMoney(value){
//         this.#money = value
//     }
//     incrementMoney(value){
//         this.setMoney(this.#money + value)
//     }
//     deletPerson(){
//         Person.people = Person.people.filter(pessoa => pessoa.#name !== this.#name)
//     }
// }

// const person = new Person('Caio', 23)
// console.log(person.intro())
// console.log(person.getName())
// console.log(person.setName("João"))
// console.log(person.getName())
// console.log(person.getMoney())
// console.log(person.incrementMoney(20))
// console.log(person.getMoney())
// console.log(Person.people)
// const person2 = new Person('Allana', 23)
// person.deletPerson()
// console.log(Person.people)


/*
promise async e await
*/

// function requestCar(drivers){
//     return new Promise((resolve,reject)=>{
//         if (drivers > 0){
//             return resolve("Seu motorista está acaminho!")
//         }
//         return reject("Não há motorista")
//     })
// }

//     Forma 1 - tratando erros
// function main(){
//     let drivers = 2

//     const request = requestCar(drivers)
//     //recebe o valor quando a função dá certo
//     request.then((text)=>{
//         console.log("Promessa concluída!", text)
//     })

//     //recebe quando dá erro
//     request.catch((err)=>{
//         console.log("Promessa rejeitada!", err)
//     })

//     //independente de Success ou Erro
//     request.finally(()=>{
//         console.log("Promessa finalizada")
//     })

// }

//     Forma 2 - Função Assíncrona

// async function  main() {
//     let drivers = 0
//     const request = await requestCar(drivers).catch(()=>null)
    
//     if (!request){
//         console.log("ERRO")
//         return
//     }

//     console.log(request)

    
// }
// main()


/*Ler json */
import json from '../person.json' with {type: "json"};
import {writeFileSync, readFileSync} from "node:fs"

// console.log(json.nome)

//transforma uma string em um objeto
// const person = JSON.parse("{\"nome\":\"Caio\",\"idade\":\"23\",\"gostos\":[\"estudar\", \"passear\"],\"lindo\":true}")
// console.log(person)

const computer = {
    motherboard : "B550A",
    cpu : 'AMD 7 5700X',
    font :{
        potency : '800w',
        model : 'Mach1'
    },
    ram : [{model:'CUSU', frequency: 3200}, {model:'HyperX', frequency: 4800}]
}

//transforma um objeto em um objeto json
// const stringJson = JSON.stringify(computer)
// console.log(stringJson)

// //escrever Json
// writeFileSync("./computer.json",stringJson,"utf8")

// //escrever Json Formatado
// const stringJson = JSON.stringify(computer, null, 2)
// writeFileSync("./computerFormatado.json",stringJson,"utf8")

//ler um json
// const computerJson =readFileSync("./computer.json","utf8")

// const computador = JSON.parse(computerJson)

// console.log(computador.cpu)

//ler json externo

// async function main(){
//     const response = await fetch('https://jsonplaceholder.typicode.com/posts/1')
//     const data = await response.json()
//     console.log(data)
// }

// main()