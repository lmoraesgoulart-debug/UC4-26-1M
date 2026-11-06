"use strict";
// import { Livro } from "./Livro";
Object.defineProperty(exports, "__esModule", { value: true });
const Carro_1 = require("./Carro");
const ContaBancaria_1 = require("./ContaBancaria");
// const livro = new Livro("Assistente do Vilão")
// console.log(livro.titulo)
// livro.exibirTitulo
const conta = new ContaBancaria_1.ContaBancaria(100);
conta.depositar(50);
conta.consultarSaldo();
//console.log(conta.saldo)
const carro = new Carro_1.Carro();
carro.acelerar();
carro.exibirVelocidade();
