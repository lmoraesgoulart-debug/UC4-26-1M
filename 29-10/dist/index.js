"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const Bicicleta_1 = require("./Bicicleta");
const Boleto_1 = require("./Boleto");
const Carro_1 = require("./Carro");
const CartaoCredito_1 = require("./CartaoCredito");
const Pagamento_1 = require("./Pagamento");
const Veiculo_1 = require("./Veiculo");
const veiculo = new Veiculo_1.Veiculo();
const carro = new Carro_1.Carro();
const bicicleta = new Bicicleta_1.Bicicleta();
veiculo.mover();
carro.mover();
bicicleta.mover();
const pagamento = [new Pagamento_1.Pagamento(), new CartaoCredito_1.CartaoCredito(), new Boleto_1.Boleto];
pagamento.forEach(pagamento => {
    pagamento.processar();
});
