//crear arreglo tipado

import { pokemon } from "../2-objetosLiterales/interfaces";
import { mudkip, treecko, torchic } from "../2-objetosLiterales/objetos";


export const listaPokemones: pokemon[] =[  // esto es un arreglo tipado, se puede usar cualquier tipo de dato
    mudkip,
    treecko,
    torchic

]

console.log(listaPokemones);