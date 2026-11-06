import { Pagamento } from "./Pagamento";

export class Boleto extends Pagamento{
    processar(): void {
        console.log("Pagamento realizado por boleto.")
    }
}