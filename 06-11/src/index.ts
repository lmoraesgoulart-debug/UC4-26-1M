import { Guerreiro } from "./Guerreiro"
import { IAtacante } from "./IAtacante"
import { Mago } from "./Mago"

const guerreiro:Guerreiro = new Guerreiro("Xablau")
const mago:Mago = new Mago("Xonas")

guerreiro.atacar()
mago.lancarMagia()

function luta(personagem:IAtacante, inimigo:IAtacante):void{
    personagem.atacar()
    inimigo.atacar()
}

luta(guerreiro,mago)

mago.curar(20)