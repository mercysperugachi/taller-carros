import axios from 'axios'

// creamos cliente de axios configurado con:
// baseURL: la URL de la API tomada de las variables de entorno de EXPO
// headers: indicar que el contenido sera json
export const client = axios.create({
    baseURL: process.env.EXPO_PUBLIC_API_URL,
    headers:{'Content-Type': 'application/json'}
})

