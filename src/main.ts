import './style.css'
import './table.css' // Importar estilos para la tabla
import { institucion, ficha  } from './1-tipos/variables' // Importar variables desde otro archivo

import { listaPokemones } from './3-arreglos/listaPokemones' // Importar el arreglo de Pokémon

console.log(listaPokemones); // Mostrar el arreglo en la consola

//Recorrer una lista en typescript
let tBody: string = '';
listaPokemones.forEach(function(pokemon) {
    tBody =  tBody + `<tr>
            <td>${pokemon.id}</td>
            <td>${pokemon.nombre}</td>
            <td>${pokemon.tipo}</td>
            <td>${pokemon.generacion}</td>
            <td>${pokemon.altura}</td>
            <td>${pokemon.peso}</td>
            <td>${pokemon.habilidad}</td>
            <td>
                <img src="${pokemon.url_imagen}" >
            </td>
          </tr>`
       
    
});
console.log(tBody);

document.querySelector<HTMLDivElement>('#app')!.innerHTML = `
  <div>
      <h1>Hola ficha ${ficha}</h1>
      <h2>Institucion ${institucion}</h2>
      <h1 class="Titulo">Lista de pokemones:</h1>
      <table>
            <thead>
                <th>id</th>
                <th>nombre</th>
                <th>tipo</th>
                <th>generacion</th>
                <th>altura</th>
                <th>peso</th>
                <th>habilidad</th>
                <th>Imagen</th>
            </thead>    
            <tbody>
                ${tBody}
            </tbody>
      </table>
      
  </div>
`

