// Importar Stack desde expo-router que defina la navegacion
// importar el queryClient y queryClienteProvider desde tanstank
// con esto se puede configurar y proveedor el cliente de querys
// y koos dentro de toda la app
import { Stack } from 'expo-router'
import { QueryClient, QueryClientProvider } from '@tanstack/react-query'

// crear una instancia de QueryCliente, y un objeto que administre la cache y el ciclo de vida
// de las querys/mutations

const qc = new QueryClient()

// Componente Layout, envolver la navegacion (Stack) dentro del Provider
// con esto todos los compónente hijos pueden usar useQuery y useMutation
// es el punto de integracion entre tanStack y navegacion con EXPO
export default function Layout() {
  return(
    <QueryClientProvider client={qc}>
      <Stack />
    </QueryClientProvider>
  
  )
}