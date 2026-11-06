import { Bergantim } from "./Bergantim";
import { Chalupa } from "./Chalupa";
import { Galeao } from "./Galeao";
import { Navio } from "./Navio";

const bergantim:Bergantim = new Bergantim("Santa Rosa", 99)
const chalupa:Chalupa = new Chalupa("LulaMaster", 9)
const galeao:Galeao = new Galeao("El negro", 50)

console.log(chalupa.exibirInformacoes())
console.log(bergantim.exibirInformacoes())
console.log(galeao.exibirInformacoes())
console.log(chalupa.navegar())
console.log(chalupa.atacar())
console.log(bergantim.navegar())
console.log(bergantim.atacar())
console.log(galeao.navegar())
console.log(galeao.atacar())

chalupa.receberDano(6)
bergantim.receberDano(10)
galeao.receberDano(15)

console.log(chalupa.exibirInformacoes())
console.log(bergantim.exibirInformacoes())
console.log(galeao.exibirInformacoes())
console.log(chalupa.explorarIlha())

galeao.repararNavio()
console.log(galeao.exibirInformacoes())

const armada:Navio[] = [bergantim,chalupa,galeao, new Bergantim("San Jose", 20)]

armada.forEach((navio) => {
    console.log(navio.navegar())
    console.log (navio.atacar())
    console.log(navio.exibirInformacoes())
    navio.receberDano(10)
    console.log(navio.exibirInformacoes())
})

