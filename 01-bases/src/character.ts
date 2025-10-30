export class Character{

    constructor(
        public id:number,
        public name:string,
        public vida:number,
        public attackepower:number,

    ){}
    attacke(target:Character):void{
    
        const daño  = Math.floor(Math.random()* this.attackepower)+1;
        target.vida -= daño;        
        console.log(`${this.name} ataca  a ${target.name} y da ${daño} punto  de daño `)
    }
    
    isAlive():boolean {
        return this.vida > 0;
    }
}
