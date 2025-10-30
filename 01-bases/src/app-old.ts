class Carro{
    constructor( public color:string,public llantas:number,public estaEncendido:boolean,public motor:string){
    }
    encender(){
       this.estaEncendido=true
       console.log("carro encendido",this.estaEncendido)
    }
    acelerar(){
        console.log("aceleracion 30% mas ")
    }
    frenar(){
        // this.estaEncendido=false
        console.log("se freno completamente carro en:",this.estaEncendido)
    }
    apagar(){
        this.frenar()
        this.estaEncendido= false
        console.log("__se apago el  carro  pero primero se freno ",this.estaEncendido)

    }
}
const coche1 = new Carro ("azul",3,false,"v3")
console.log(coche1);
coche1.encender()
console.log(coche1);
coche1.apagar()

console.log(coche1)