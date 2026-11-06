"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Aves = void 0;
const Animal_1 = require("./Animal");
class Aves extends Animal_1.Animal {
    constructor(nome, idade) {
        super(nome, idade);
    }
}
exports.Aves = Aves;
