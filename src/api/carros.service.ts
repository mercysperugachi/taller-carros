// importar el cliente axios configuado en client.ts
// importamos el tipo carro para tipar la respuesta de api
import { client } from './client'
import { Carro } from '../types/carro'

// Definir un servicio carroService
// Este servicio va a centralizar las operaciones relaciones
// con la entidad carro y contendra metodos asincronicos para interactuar con le API
export const carrosService = {
    // GET: obtiene todos los carros del backend
    // returna una promesa con un arreglo de objetos Carro
    getAll: async (): Promise<Carro[]> =>{
        const {data} = await client.get<Carro[]>('/carros')
        return data
    },

    // POST: agregar un nuevo carro enviando la marca al backend
    // returna una promesa con el objeto carro recien creado
    add: async (marca:string): Promise<Carro> =>{
        const {data} = await client.post<Carro>('/carros', {marca})
        return data
    },

}