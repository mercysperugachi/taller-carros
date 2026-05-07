import React, { useState } from 'react';
import { StyleSheet, TextInput, Button, View, Alert, ActivityIndicator } from 'react-native';
import { router, Link } from 'expo-router';

import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import { authApi } from '@/src/features/auth/api/authApi';

export default function LoginScreen() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);

  const handleLogin = async () => {
    if (!email || !password) {
      Alert.alert('Error', 'Por favor ingresa tu correo y contraseña.');
      return;
    }

    setLoading(true);
    try {
      await authApi.signIn(email, password);
      // Redirigir al inicio después de un login exitoso
      router.replace('/(tabs)');
    } catch (error: any) {
      Alert.alert('Error al iniciar sesión', error.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <ThemedView style={styles.container}>
      <ThemedText type="title" style={styles.title}>Taller Carros</ThemedText>
      <ThemedText type="subtitle" style={styles.subtitle}>Iniciar Sesión</ThemedText>

      <View style={styles.form}>
        <TextInput
          style={styles.input}
          placeholder="Correo electrónico (@epn.edu.ec)"
          placeholderTextColor="#9BA1A6"
          value={email}
          onChangeText={setEmail}
          autoCapitalize="none"
          keyboardType="email-address"
        />
        <TextInput
          style={styles.input}
          placeholder="Contraseña"
          placeholderTextColor="#9BA1A6"
          value={password}
          onChangeText={setPassword}
          secureTextEntry
        />

        {loading ? (
          <ActivityIndicator size="large" color="#0a7ea4" style={{ marginTop: 10 }} />
        ) : (
          <Button title="Ingresar" onPress={handleLogin} color="#0a7ea4" />
        )}
      </View>

      <Link href="/register" asChild>
        <ThemedText type="link" style={styles.link}>
          ¿No tienes cuenta? Regístrate aquí
        </ThemedText>
      </Link>
    </ThemedView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    justifyContent: 'center',
  },
  title: {
    textAlign: 'center',
    marginBottom: 10,
  },
  subtitle: {
    textAlign: 'center',
    marginBottom: 30,
    fontWeight: 'normal',
  },
  form: {
    gap: 15,
    marginBottom: 20,
  },
  input: {
    borderWidth: 1,
    borderColor: '#ccc',
    padding: 15,
    borderRadius: 8,
    fontSize: 16,
    backgroundColor: '#fff',
    color: '#000', // Ajusta según tu tema oscuro/claro si es necesario
  },
  link: {
    textAlign: 'center',
    marginTop: 20,
  },
});