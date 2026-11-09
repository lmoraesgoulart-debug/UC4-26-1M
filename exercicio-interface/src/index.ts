import { Desenvolvedor } from "./Desenvolvedor";
import { Gerente } from "./Gerente";
import { LiderTecnico } from "./LiderTecnico";

const desenvolvedor:Desenvolvedor = new Desenvolvedor("Laura")
const gerente:Gerente = new Gerente("Evie")
const liderTecnico:LiderTecnico = new LiderTecnico("Reinaldo")

desenvolvedor.programar()
desenvolvedor.trabalhar()
gerente.gerenciar()
gerente.trabalhar()
liderTecnico.gerenciar()
liderTecnico.programar()
liderTecnico.trabalhar()