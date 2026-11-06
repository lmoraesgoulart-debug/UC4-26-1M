import { Mamifero } from "./Mamifero";

// usando a palavra 'extends',
// informamos que a classe Cachorro herda da classe Mamifero

export class Cachorro extends Mamifero{
    raca:string

    constructor(raca:string, nome:string, patas:number, pelo:string){
        // super vem de 'superclass', que é a classe pai
        // super() nada mais é do que o constructor da classe pai
        super(nome, patas, pelo);
        this.raca = raca
    }

    correr():void{
        console.log(`${this.getNome()} está correndo com suas ${this.patas}!`)
    }
}

// privete > só a própria classe pode acessar diretamente usando 'this.atrbuto'. Orestante precisa usar 'getAtributo' ou 'setAtributo'

// public > qualquer um acessa e modifica diretamente. não precisa de getters ou stters

// protected > tanto a classe pai quanto as classes filhas podem acessar diretamente. O restante precisa usar 'getAtributo' ou 'setAtributo'