
//Objeto literal:
//Tipo de objetos mas simple en TypeSript
//En ts -js

import { pokemon } from './interfaces'; // Importar la interfaz pokemon

export const mudkip: pokemon = {
    id: 1,
    tipo : 'agua',
    nombre: 'Mudkip',
    generacion: 3,
    altura: 0.4,
    peso: 7.6,
    habilidad: 'Torrent',
    url_imagen: 'https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/258.png' // URL de la imagen del Pokémon
}
export const treecko: pokemon = {
    id: 2,
    tipo : 'planta',
    nombre: 'Treecko',
    generacion: 3,
    altura: 0.8,
    peso: 7.6,
    habilidad: 'Overgrow',
    url_imagen: 'https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/252.png'
}
export const torchic: pokemon  = {
    id: 3,
    tipo : 'fuego',
    nombre: 'Torchic',
    generacion: 3,
    altura: 0.5,
    peso: 4.7,
    habilidad: 'Blaze',
    url_imagen: 'https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/255.png'
}
//exportacion por defecto 
//para seguir el pricipio 
//De responsabilidad unica
//en cada archivo va a ir un solo componente

// aleternativa 1:::|||||||      export default mudkip; // Exportar el objeto literal como exportación por defecto