export class Livro {
    titulo:string

    constructor(titulo:string){
        this.titulo = titulo
    }

    exibirTitulo():void{
        console.log(`Titulo: ${this.titulo}`)
    }
}