

 export class ContaBancaria {
    private saldo: number

    constructor(saldoInicial: number) {
        this.saldo = saldoInicial
    }

    public consultarSaldo(): void {
        console.log(`Saldo: R$ ${this.saldo.toFixed(2)}`)
    }

    public depositar(valor: number): void {
        if (valor > 0) {
            this.saldo += valor
        }
    }
}

const conta = new ContaBancaria(100)

conta.consultarSaldo()
