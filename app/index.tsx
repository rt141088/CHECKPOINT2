import React, { useState, useEffect } from 'react';
import {
  View, Text, TextInput,
  TouchableOpacity, StyleSheet,
  Alert, ActivityIndicator
} from 'react-native';
import { useRouter } from 'expo-router';
import { login } from '../services/authService';
import { auth } from '../services/firebaseConfig';
import { onAuthStateChanged } from 'firebase/auth';

export default function LoginScreen() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const router = useRouter();

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (user) => {
      if (user) {
        router.replace('/home');
      }
    });
    return unsubscribe;
  }, []);

  const handleLogin = async () => {
    if (!email || !password) {
      Alert.alert('Erro', 'Por favor, preencha todos os campos.');
      return;
    }

    setLoading(true);

    try {
      await login(email, password);
    } catch (error: any) {
      Alert.alert('Erro no Login', error.message);
      setLoading(false);
    }
  };

  return (
    <View style={styles.container}>
      <View style={styles.card}>

        {/* 🔥 TÍTULO AJUSTADO */}
        <Text style={styles.title}>CheckPoint</Text>
        <Text style={styles.subtitle}>Portal do Professor</Text>

        {/* EMAIL */}
        <View style={styles.inputContainer}>
          <Text style={styles.label}>Email</Text>
          <TextInput
            style={styles.input}
            placeholder="professor@fiap.com.br"
            placeholderTextColor="#888"
            value={email}
            onChangeText={setEmail}
            keyboardType="email-address"
            autoCapitalize="none"
          />
        </View>

        {/* SENHA */}
        <View style={styles.inputContainer}>
          <Text style={styles.label}>Senha</Text>
          <TextInput
            style={styles.input}
            placeholder="********"
            placeholderTextColor="#888"
            secureTextEntry
            value={password}
            onChangeText={setPassword}
          />
        </View>

        {/* BOTÃO LOGIN */}
        <TouchableOpacity
          style={styles.button}
          onPress={handleLogin}
          disabled={loading}
        >
          {loading ? (
            <ActivityIndicator color="#fff" />
          ) : (
            <Text style={styles.buttonText}>Entrar no Sistema</Text>
          )}
        </TouchableOpacity>

        {/* 🔥 NOVO BOTÃO CADASTRAR */}
        <TouchableOpacity
          onPress={() => router.push('/register')}
          style={styles.registerButton}
        >
          <Text style={styles.registerText}>
            Não tem conta? Cadastre-se
          </Text>
        </TouchableOpacity>

      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#0f172a',
    justifyContent: 'center',
    padding: 20,
  },

  card: {
    backgroundColor: '#1e293b',
    padding: 30,
    borderRadius: 20,
    shadowColor: '#000',
    shadowOpacity: 0.3,
    shadowOffset: { width: 0, height: 10 },
    shadowRadius: 20,
    elevation: 10,
  },

  title: {
    fontSize: 28,
    fontWeight: '800',
    color: '#38bdf8',
    textAlign: 'center',
    marginBottom: 5,
  },

  subtitle: {
    fontSize: 16,
    color: '#94a3b8',
    textAlign: 'center',
    marginBottom: 30,
  },

  inputContainer: {
    marginBottom: 20,
  },

  label: {
    color: '#cbd5e1',
    marginBottom: 8,
    fontSize: 14,
    fontWeight: '600',
  },

  input: {
    backgroundColor: '#0f172a',
    borderRadius: 12,
    padding: 15,
    color: '#fff',
    borderWidth: 1,
    borderColor: '#334155',
    fontSize: 16,
  },

  button: {
    backgroundColor: '#0ea5e9',
    padding: 18,
    borderRadius: 12,
    alignItems: 'center',
    marginTop: 10,
  },

  buttonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: 'bold',
  },

  // 🔥 NOVO ESTILO
  registerButton: {
    marginTop: 20,
    alignItems: 'center'
  },

  registerText: {
    color: '#38bdf8',
    fontSize: 14
  }
});