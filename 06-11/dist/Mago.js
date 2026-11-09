"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Mago = void 0;
class Mago {
    constructor(nome) {
        this.nome = nome;
    }
    lancarMagia() {
        console.log(`${this.nome} lança uma bola de fogo!`);
    }
    atacar() {
        console.log(`O ${this.nome} está atacando.`);
    }
}
exports.Mago = Mago;
