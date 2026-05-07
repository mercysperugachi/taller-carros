import { useState } from 'react'
import {View, Text, TextInput,Button, FlatList, Alert} from 'react-native'
import { carrosService } from '../../src/api/carros.service'
import { useCarros, useAgregarCarro } from '../../src/hooks/useCarros'

// Importar authApi
import { authApi } from '@/src/features/auth/api/authApi';

// Componente principal de la App
// Maneje el input de la marca con el estado local
// obtener la lista de carros usando el hook useCarros
// definida la función agregar carros que usa el hook useAgregarCarro
export default function App() {
  // estado local para controlar elñ valor del input de marca
  const [marca, setMarca] = useState('')
  // Hook useCarros: obtiene la lista de carros desde la API
  const {data:carros} = useCarros()
  // Hook useAgregarCarro: prepara la mutacion para agregar un carro
  const agregarMutation = useAgregarCarro()

  // Funcion agregar
  // Ejecuta la mutacion con la marca actual
  // al terminar con exito, limpia el input
  const agregar = () => {
    agregarMutation.mutate(marca,{onSuccess: ()=> setMarca('')})
  }

  // Función para cerrar sesión
  const cerrarSesion = async () => {
    try {
      await authApi.signOut();
      // El _layout.tsx detectará el cambio automáticamente y te enviará al login
    } catch (error: any) {
      Alert.alert('Error', error.message);
    }
  };

  return (
    <View style={{flex:1, paddingTop:60}}>
      {/* Botón de Logout arriba */}
      <View style={{ marginBottom: 20 }}>
        <Button title="Cerrar Sesión" color="red" onPress={cerrarSesion} />
      </View>
      
      <TextInput
        value= {marca}
        onChangeText={setMarca}
        style={{borderWidth:3 }}      
      />
      <Button title="Agregar" onPress={agregar}/>
      <FlatList
        data = {carros}
        keyExtractor={ item => item.id}
        renderItem={({item}) => <Text>{item.marca}</Text>}
      />
    </View>
  )
}