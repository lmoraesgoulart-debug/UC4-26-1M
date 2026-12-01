export class Personagem {
    protected nome:string
    protected vida:number
    protected vidaMaxima:number
    protected ataque:number
    protected defesa:number

    constructor(nome:string, vida:number, vidaMaxima:number, ataque:number, defesa:number){
        this.nome = nome
        this.vida = vida
        this.vidaMaxima = vidaMaxima
        this.ataque = ataque
        this.defesa = defesa
    }

    exibirStatus():string {
        return `Nome: ${this.nome}.
        Vida: ${this.vida}.
        Vida Máxima: ${this.vidaMaxima}.
        Ataque: ${this.ataque}.
        Defesa: ${this.defesa}.`
    }

   getVida():number{
    return this.vida
   }

   setVida(vidaAtual:number):void {
    this.vida = vidaAtual
   }

   getvidaMaxima():number{
    return this.vida
   }

   receberDano(valor): void {
      if (valor <= 0) return
        this.vidaAtual -= valor

      if (this.vidaAtual)
    } 
}