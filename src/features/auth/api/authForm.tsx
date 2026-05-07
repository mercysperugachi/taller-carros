import React from 'react';
import { View, TextInput, Button, StyleSheet, ActivityIndicator } from 'react-native';
import { useForm, Controller } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';

import { ThemedText } from '@/components/themed-text';
import { loginSchema, registerSchema, LoginFormValues, RegisterFormValues } from './authSchema';

interface AuthFormProps {
  type: 'login' | 'register';
  onSubmit: (data: any) => void;
  isLoading: boolean;
}

export function AuthForm({ type, onSubmit, isLoading }: AuthFormProps) {
  // Elegir el esquema dependiendo del tipo de formulario
  const schema = type === 'login' ? loginSchema : registerSchema;
  
  const { control, handleSubmit, formState: { errors } } = useForm({
    resolver: zodResolver(schema),
    defaultValues: type === 'login' 
      ? { email: '', password: '' } 
      : { email: '', password: '', carrera: '' }
  });

  return (
    <View style={styles.form}>
      {/* Campo: Correo Electrónico */}
      <Controller
        control={control}
        name="email"
        render={({ field: { onChange, onBlur, value } }) => (
          <View>
            <TextInput
              style={[styles.input, errors.email && styles.inputError]}
              placeholder="Correo electrónico (@epn.edu.ec)"
              placeholderTextColor="#9BA1A6"
              onBlur={onBlur}
              onChangeText={onChange}
              value={value}
              autoCapitalize="none"
              keyboardType="email-address"
            />
            {errors.email && <ThemedText style={styles.errorText}>{errors.email.message as string}</ThemedText>}
          </View>
        )}
      />

      {/* Campo: Carrera (SOLO PARA REGISTRO) */}
      {type === 'register' && (
        <Controller
          control={control}
          name="carrera"
          render={({ field: { onChange, onBlur, value } }) => (
            <View>
              <TextInput
                style={[styles.input, errors.carrera && styles.inputError]}
                placeholder="¿De qué carrera eres?"
                placeholderTextColor="#9BA1A6"
                onBlur={onBlur}
                onChangeText={onChange}
                value={value}
              />
              {errors.carrera && <ThemedText style={styles.errorText}>{errors.carrera.message as string}</ThemedText>}
            </View>
          )}
        />
      )}

      {/* Campo: Contraseña */}
      <Controller
        control={control}
        name="password"
        render={({ field: { onChange, onBlur, value } }) => (
          <View>
            <TextInput
              style={[styles.input, errors.password && styles.inputError]}
              placeholder="Contraseña"
              placeholderTextColor="#9BA1A6"
              onBlur={onBlur}
              onChangeText={onChange}
              value={value}
              secureTextEntry
            />
            {errors.password && <ThemedText style={styles.errorText}>{errors.password.message as string}</ThemedText>}
          </View>
        )}
      />

      {/* Botón de Submit */}
      {isLoading ? (
        <ActivityIndicator size="large" color="#0a7ea4" style={{ marginTop: 10 }} />
      ) : (
        <Button 
          title={type === 'login' ? 'Ingresar' : 'Registrarse'} 
          onPress={handleSubmit(onSubmit)} 
          color="#0a7ea4" 
        />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  form: {
    gap: 15,
    marginBottom: 20,
    width: '100%',
  },
  input: {
    borderWidth: 1,
    borderColor: '#ccc',
    padding: 15,
    borderRadius: 8,
    fontSize: 16,
    backgroundColor: '#fff',
    color: '#000',
  },
  inputError: {
    borderColor: 'red',
  },
  errorText: {
    color: 'red',
    fontSize: 12,
    marginTop: 4,
    marginLeft: 4,
  },
});