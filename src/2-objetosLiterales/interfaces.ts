//Interface: 
//contrato de diseño 
//los componentes que implementen el contrato,
//deben implemnetar lo definido 
//en el mismo

export  interface pokemon {
    id:number,
    nombre: string,
    tipo: string,
    generacion:number,
    altura:number,
    peso:number,
    habilidad:string
    url_imagen:string

}