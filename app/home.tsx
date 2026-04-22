import React, { useEffect, useState } from 'react';
import { View, Text, StyleSheet, FlatList, TouchableOpacity, Alert, ActivityIndicator } from 'react-native';
import { useRouter } from 'expo-router';
import { listarAlunos, deletarAluno, Aluno } from '../services/alunoService';
import { logout } from '../services/authService';
import { useFocusEffect } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';

export default function HomeScreen() {
  const [alunos, setAlunos] = useState<Aluno[]>([]);
  const [loading, setLoading] = useState(true);
  const router = useRouter();

  useFocusEffect(
    React.useCallback(() => {
      fetchAlunos();
    }, [])
  );

  const fetchAlunos = async () => {
    setLoading(true);
    try {
      const data = await listarAlunos();
      setAlunos(data);
    } catch (error) {
      Alert.alert('Erro', 'Não foi possível carregar os alunos.');
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id: string, nome: string) => {
  console.log("ID:", id);

  try {
    await deletarAluno(id);
    Alert.alert("SUCESSO", "Excluiu!");
    fetchAlunos();
  } catch (error) {
    console.log("ERRO:", error);
    Alert.alert("Erro real", JSON.stringify(error));
  }
};

  const handleLogout = async () => {
    await logout();
    router.replace('/');
  };

  const renderItem = ({ item }: { item: Aluno }) => (
    <TouchableOpacity
      style={styles.card}
      onPress={() => router.push(`/checkpoints/${item.id}` as any)}
      activeOpacity={0.7}
    >
      <View style={styles.cardContent}>
        <View style={styles.avatar}>
          <Text style={styles.avatarText}>{item.nome.charAt(0).toUpperCase()}</Text>
        </View>
        <Text style={styles.alunoName}>{item.nome}</Text>
      </View>
      <TouchableOpacity
  style={styles.deleteButton}
  onPress={(e) => {e.stopPropagation();handleDelete(item.id, item.nome);
  }}
>
        <Ionicons name="trash-outline" size={24} color="#ef4444" />
      </TouchableOpacity>
    </TouchableOpacity>
  );

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>Turma</Text>
        <TouchableOpacity onPress={handleLogout} style={styles.logoutBtn}>
          <Ionicons name="log-out-outline" size={24} color="#94a3b8" />
        </TouchableOpacity>
      </View>

      {loading ? (
        <View style={styles.center}>
          <ActivityIndicator size="large" color="#38bdf8" />
        </View>
      ) : (
        <FlatList
          data={alunos}
          keyExtractor={(item) => item.id}
          renderItem={renderItem}
          contentContainerStyle={styles.list}
          ListEmptyComponent={
            <View style={styles.emptyContainer}>
              <Ionicons name="people-outline" size={48} color="#334155" />
              <Text style={styles.emptyText}>Nenhum aluno cadastrado.</Text>
            </View>
          }
        />
      )}

      <TouchableOpacity
        style={styles.fab}
        onPress={() => router.push('/cadastrar')}
      >
        <Ionicons name="add" size={32} color="#fff" />
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#0f172a' },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingTop: 60,
    paddingBottom: 20,
    backgroundColor: '#1e293b',
    borderBottomWidth: 1,
    borderBottomColor: '#334155'
  },
  title: { fontSize: 24, fontWeight: 'bold', color: '#fff' },
  logoutBtn: { padding: 5 },
  list: { padding: 20, paddingBottom: 100 },
  card: {
    backgroundColor: '#1e293b',
    borderRadius: 16,
    padding: 15,
    marginBottom: 15,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    shadowColor: '#000',
    shadowOpacity: 0.2,
    shadowOffset: { width: 0, height: 4 },
    shadowRadius: 10,
    elevation: 5,
  },
  cardContent: { flexDirection: 'row', alignItems: 'center' },
  avatar: {
    width: 46, height: 46, borderRadius: 23,
    backgroundColor: '#0ea5e9',
    justifyContent: 'center', alignItems: 'center',
    marginRight: 15
  },
  avatarText: { color: '#fff', fontSize: 18, fontWeight: 'bold' },
  alunoName: { color: '#f1f5f9', fontSize: 18, fontWeight: '600' },
  deleteButton: { padding: 10 },
  center: { flex: 1, justifyContent: 'center', alignItems: 'center' },
  fab: {
    position: 'absolute', bottom: 30, right: 30,
    backgroundColor: '#0ea5e9',
    width: 64, height: 64, borderRadius: 32,
    justifyContent: 'center', alignItems: 'center',
    shadowColor: '#0ea5e9', shadowOpacity: 0.4,
    shadowOffset: { width: 0, height: 4 },
    shadowRadius: 10, elevation: 8
  },
  emptyContainer: { alignItems: 'center', marginTop: 100 },
  emptyText: { color: '#64748b', fontSize: 16, marginTop: 15 }
});
