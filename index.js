const prompt = require('prompt-sync')()
const Usuario = require("./class/Usuario")
const Produto = require("./class/Produto")
const Sintomas = require("./class/Sintomas")

console.log("Olá seja bem vindo a saúde+")
const nome = prompt(" Qual o seu nome? ")
const email = prompt("Informe seu e-mail: ")
const cpf = prompt("Informe seu CPF: ")

const user = new Usuario(nome, email, cpf)

const produto1 = new Produto("Paracetamol", 12.20, 10)
const produto2 = new Produto("Dipirona", 12.20, 10)
const produto3 = new Produto("Buscopan", 12.20, 10)

console.log(`Olá, ${user.nome}! Vou te ajudar com base nos seus sintomas.`)


const dorCabeca = prompt("Você está com dor de cabeça? (sim/não) ").toLowerCase() === "s" ? true : false
const febre = prompt("Você está com febre? (sim/não) ").toLowerCase() === "s" ? true : false
const colica = prompt("Você está com cólica? (sim/não) ").toLowerCase() === "s" ? true : false

const sintomas = new Sintomas(dorCabeca, febre, colica)

let medicamento = null

if (sintomas.dorDeCabeca) {
    medicamento = produto1
} else if (sintomas.febre) {
    medicamento = produto2
} else if (sintomas.colica) {
    medicamento = produto3
}

if (medicamento) {
    console.log(`\nRemédio recomendado: ${medicamento.nome}`)
    console.log(`Preço: R$ ${medicamento.preco.toFixed(2)}`)
} else {
    console.log("\nNão foi possível identificar sintomas para recomendar um remédio. Procure um médico, se precisar.")
}

