"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Livro = void 0;
class Livro {
    constructor(titulo) {
        this.titulo = titulo;
    }
    exibirTitulo() {
        console.log(`Titulo: ${this.titulo}`);
    }
}
exports.Livro = Livro;
