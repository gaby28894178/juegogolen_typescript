import { Battle } from "./battle";
import { Character } from "./character";
import { Logger } from "./logger";

const logger = new Logger()
const battle = new Battle(logger)

const heroe = new Character (1,"shito",230,23)
const monster = new Character(2,"golen",160,15)

console.log("inicia  la batalla......");
battle.battle(heroe,monster);

console.log("batalla terminada ");
// console.log("__________________________________");
// console.log(heroe)
// console.log(monster)
// console.log("__________________________________");
// console.log(monster.isAlive())

