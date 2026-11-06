import { Bicicleta } from "./Bicicleta";
import { Boleto } from "./Boleto";
import { Carro } from "./Carro";
import { CartaoCredito } from "./CartaoCredito";
import { Pagamento } from "./Pagamento";
import { Veiculo } from "./Veiculo";

const veiculo = new Veiculo()
const carro = new Carro()
const bicicleta = new Bicicleta()

veiculo.mover()
carro.mover()
bicicleta.mover()

const pagamento: Pagamento[] = [new Pagamento(), new CartaoCredito(), new Boleto]

pagamento.forEach(pagamento => {
    pagamento.processar()
})