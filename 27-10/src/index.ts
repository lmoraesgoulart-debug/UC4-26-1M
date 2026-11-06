import { Animal } from "./Animal";
import { Coruja } from "./Coruja";
import { Crocodilo } from "./Crocodilo";
import { Mamifero } from "./Mamifero";
import { Reptil } from "./Reptil";

// Criando objetos
const cachorro = new Mamifero("Rex", 5, true);
const cobra = new Reptil("Naja", 2, "escamas lisas");
const crocodilo = new Crocodilo("Trystan", 67, "escamas coloridas")
const coruja = new Coruja("Becky", 35)


cachorro.mover();      // herdado da classe Animal
cachorro.amamentar();  // método da classe Mamifero

cobra.mover();         // herdado da classe Animal
cobra.botarOvo();      // método da classe Reptil

crocodilo.botarOvo();
crocodilo.mover();
crocodilo.nadar();

const meuArray: Animal[] = [cachorro, coruja, crocodilo]

for(let i = 0; i < meuArray.length; i++){
    meuArray[i].comer()
}
