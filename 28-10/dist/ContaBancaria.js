"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.ContaBancaria = void 0;
class ContaBancaria {
    constructor(saldoInicial) {
        this.saldo = saldoInicial;
    }
    consultarSaldo() {
        console.log(`Saldo: R$ ${this.saldo.toFixed(2)}`);
    }
    depositar(valor) {
        if (valor > 0) {
            this.saldo += valor;
        }
    }
}
exports.ContaBancaria = ContaBancaria;
const conta = new ContaBancaria(100);
conta.consultarSaldo();
