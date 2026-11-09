"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Guerreiro = void 0;
// eu estou dizendo que qualquer Guerreiro deve seguir as regras que a interface IAtacante manda
class Guerreiro {
    constructor(nome) {
        this.nome = nome;
    }
    atacar() {
        console.log(`${this.nome} ataca com a espada!`);
    }
}
exports.Guerreiro = Guerreiro;
