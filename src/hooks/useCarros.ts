// importar los hooks de tanstank query
// -useQuery: para consultas get
// -useMutation: para operaciones POST/PUT/DELETE
// -useQueryCliente:para interactuar con la cache
import {useQuery, useMutation, useQueryClient} from '@tanstack/react-query'
// importar el servicio carrosService para las funciones API
import { carrosService } from '../api/carros.service'
import { use } from 'react'

// Definir constante Key, me va a servir como identificador unico
// para las querys relacionadas con el recurso carros
const KEY = ['carros']

// hook personalizado useCarros
// Para envcapsular la logica de obtener carros desde la api
// utilizar useQuery que rremplaza el useEffect y el useState con queryKey 'carros'
// -queryPin: ejecuta carrosService.getAll() y muestre un console log
// -staleTime: definir que lo9s datos se mantengan cacheados por n minutos
export function useCarros(){
    return useQuery({
        queryKey: ['carros'],
        queryFn: ()=>{
            console.log(' GET ejecutado, se fue a la red')
            return carrosService.getAll()
        },
        staleTime: 1000*60*5 // cache valido de 5 minutos
    })
}

// Hook personalizado
// Encapsular la logica de agregar un carro nuevo
// usar useMutation para limpiar a carrosService.add()
// onSuccess: invalida la query 'carros' para regresar la lista automaticamente cuando haya cambios
export function useAgregarCarro(){
    const qc = useQueryClient()
    return useMutation({
        mutationFn: (marca:string) => carrosService.add(marca),
        onSuccess: () =>{qc.invalidateQueries({queryKey:KEY})}
    })

}