// Importar Stack desde expo-router que defina la navegacion
// importar el queryClient y queryClienteProvider desde tanstank
// con esto se puede configurar y proveedor el cliente de querys
// y koos dentro de toda la app
import { Stack , useRouter, useSegments} from 'expo-router'
import { QueryClient, QueryClientProvider } from '@tanstack/react-query'

import { useState, useEffect } from 'react'
// supabase
import { supabase } from '@/src/shared/api/supabase'
import { Session } from '@supabase/supabase-js'


// crear una instancia de QueryCliente, y un objeto que administre la cache y el ciclo de vida
// de las querys/mutations

const qc = new QueryClient()

// Componente Layout, envolver la navegacion (Stack) dentro del Provider
// con esto todos los compónente hijos pueden usar useQuery y useMutation
// es el punto de integracion entre tanStack y navegacion con EXPO
export default function Layout() {
  const [session, setSession] = useState<Session|null>(null)
  const [initialized, setInitialized] = useState(false)
  const segments = useSegments()
  const router = useRouter()

  useEffect(() => {
    // 1. Obtener la sesión actual al cargar la app
    supabase.auth.getSession().then(({ data: { session } }) => {
      setSession(session);
      setInitialized(true); // Ya revisamos la sesión inicial
    });

    // 2. Escuchar cambios en la autenticación (cuando el usuario hace login o logout)
    const { data: { subscription } } = supabase.auth.onAuthStateChange((_event, session) => {
      setSession(session);
    });

    // Limpiar la suscripción cuando el componente se desmonte
    return () => subscription.unsubscribe();
  }, []);

  useEffect(() => {
    // No hacer nada hasta que sepamos el estado inicial de la sesión
    if (!initialized) return;

    // Verificar en qué parte de la app estamos. 
    // segments[0] nos dice la carpeta principal, ej: '(tabs)'
    const inTabsGroup = segments[0] === '(tabs)';

    if (!session && inTabsGroup) {
      // Si NO hay sesión y trata de entrar a la app, lo mandamos al login
      router.replace('/login');
    } else if (session && !inTabsGroup) {
      // Si SÍ hay sesión y está en la pantalla de login/register, lo mandamos adentro
      router.replace('/(tabs)');
    }
  }, [session, initialized, segments])





  return(
    <QueryClientProvider client={qc}>
      <Stack>
        <Stack.Screen name="(tabs)" options={{headerShown:false}}/>
        <Stack.Screen name="login" options={{headerShown: false, title: 'Login'}}/>
        <Stack.Screen name="register" options={{ headerShown: false, title: 'Registro' }} />
        <Stack.Screen name="modal" options={{ presentation: 'modal' }} />
      </Stack>
    </QueryClientProvider>
  
  )
}