import React, { useState } from "react";
import {
  View, Text, TextInput,
  TouchableOpacity, StyleSheet,
  Alert, ActivityIndicator
} from "react-native";
import { useRouter } from "expo-router";
import { createUserWithEmailAndPassword } from "firebase/auth";
import { auth } from "../services/firebaseConfig";

export default function RegisterScreen() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const router = useRouter();

  const handleRegister = async () => {
    if (!email || !password) {
      Alert.alert("Erro", "Preencha todos os campos");
      return;
    }

    setLoading(true);

    try {
      await createUserWithEmailAndPassword(auth, email, password);

      Alert.alert("Sucesso", "Conta criada com sucesso!");

      router.replace("/"); // volta pro login

    } catch (error: any) {
      Alert.alert("Erro", error.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <View style={styles.container}>
      <View style={styles.card}>

        <Text style={styles.title}>Criar Conta</Text>

        <TextInput
          style={styles.input}
          placeholder="Email"
          placeholderTextColor="#888"
          value={email}
          onChangeText={setEmail}
          autoCapitalize="none"
        />

        <TextInput
          style={styles.input}
          placeholder="Senha"
          placeholderTextColor="#888"
          secureTextEntry
          value={password}
          onChangeText={setPassword}
        />

        <TouchableOpacity
          style={styles.button}
          onPress={handleRegister}
          disabled={loading}
        >
          {loading ? (
            <ActivityIndicator color="#fff" />
          ) : (
            <Text style={styles.buttonText}>Cadastrar</Text>
          )}
        </TouchableOpacity>

      <TouchableOpacity onPress={() => router.replace('/')}>
  <Text style={styles.link}>Voltar para login</Text>
</TouchableOpacity>

      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#0f172a",
    justifyContent: "center",
    padding: 20,
  },

  card: {
    backgroundColor: "#1e293b",
    padding: 30,
    borderRadius: 20,
  },

  title: {
    fontSize: 24,
    color: "#38bdf8",
    textAlign: "center",
    marginBottom: 20,
    fontWeight: "bold",
  },

  input: {
    backgroundColor: "#0f172a",
    borderRadius: 12,
    padding: 15,
    color: "#fff",
    borderWidth: 1,
    borderColor: "#334155",
    marginBottom: 15,
  },

  button: {
    backgroundColor: "#10b981",
    padding: 15,
    borderRadius: 12,
    alignItems: "center",
  },

  buttonText: {
    color: "#fff",
    fontWeight: "bold",
  },

  link: {
    color: "#38bdf8",
    marginTop: 15,
    textAlign: "center",
  },
});