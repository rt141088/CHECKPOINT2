import React, { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, StyleSheet, Alert, ActivityIndicator } from 'react-native';
import { useRouter } from 'expo-router';
import { cadastrarAluno } from '../services/alunoService';
import { Ionicons } from '@expo/vector-icons';

export default function CadastrarScreen() {
  const [nome, setNome] = useState('');
  const [loading, setLoading] = useState(false);
  const router = useRouter();

  const handleCadastrar = async () => {
    if (!nome.trim()) {
      Alert.alert('Atenção', 'Digite o nome do aluno.');
      return;
    }
    setLoading(true);
    try {
      await cadastrarAluno(nome);
      Alert.alert('Sucesso', 'Aluno cadastrado com sucesso!', [
        { text: 'OK', onPress: () => router.back() }
      ]);
    } catch (error) {
      Alert.alert('Erro', 'Não foi possível cadastrar o aluno.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => router.back()} style={styles.backBtn}>
          <Ionicons name="close" size={28} color="#fff" />
        </TouchableOpacity>
        <Text style={styles.title}>Novo Aluno</Text>
        <View style={{ width: 28 }} />
      </View>

      <View style={styles.content}>
        <Text style={styles.label}>Nome Completo</Text>
        <TextInput
          style={styles.input}
          placeholder="Ex: João Silva"
          placeholderTextColor="#64748b"
          value={nome}
          onChangeText={setNome}
          autoFocus
        />

        <TouchableOpacity style={styles.button} onPress={handleCadastrar} disabled={loading}>
          {loading ? (
            <ActivityIndicator color="#fff" />
          ) : (
            <Text style={styles.buttonText}>Salvar Aluno</Text>
          )}
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#0f172a' },
  header: {
    flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center',
    padding: 20, paddingTop: 40, backgroundColor: '#1e293b'
  },
  backBtn: { padding: 5 },
  title: { fontSize: 20, fontWeight: 'bold', color: '#fff' },
  content: { padding: 20, marginTop: 20 },
  label: { color: '#cbd5e1', marginBottom: 10, fontSize: 16, fontWeight: '600' },
  input: {
    backgroundColor: '#1e293b',
    borderRadius: 12, padding: 18, color: '#fff',
    borderWidth: 1, borderColor: '#334155', fontSize: 16,
    marginBottom: 30
  },
  button: {
    backgroundColor: '#0ea5e9',
    padding: 18, borderRadius: 12, alignItems: 'center',
  },
  buttonText: { color: '#fff', fontSize: 16, fontWeight: 'bold' }
});
