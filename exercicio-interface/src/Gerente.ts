import { IGerente } from "./IGerente"
import { ITrabalhador } from "./ITrabalhador"

export class Gerente implements ITrabalhador, IGerente{
   private nome:string

    constructor(nome:string){
        this.nome = nome
    }

    trabalhar(): void {
    console.log(`${this.nome} está trabalhando!`)
    }

    gerenciar(): void {
        console.log(`${this.nome} está gerenciando...`)
    }


}