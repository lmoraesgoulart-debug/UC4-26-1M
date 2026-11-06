import { Conta } from "./Conta";

export class ContaPoupanca extends Conta {
   constructor(saldo:number){
    super(saldo)
   }

   aplicarJuros(valor:number):void{
    this.atualizarSaldo(this.saldo * (valor/100))
   }
}