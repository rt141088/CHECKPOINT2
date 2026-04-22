import React, { useEffect, useState } from 'react';
import {
  View, Text, TextInput, TouchableOpacity,
  StyleSheet, Alert, ActivityIndicator, ScrollView
} from 'react-native';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { listarAlunos, salvarNotas, Aluno } from '../../services/alunoService';
import { Ionicons } from '@expo/vector-icons';

export default function CheckpointsScreen() {
  const { id } = useLocalSearchParams();
  const router = useRouter();

  const [aluno, setAluno] = useState<Aluno | null>(null);
  const [cp1, setCp1] = useState('');
  const [cp2, setCp2] = useState('');
  const [cp3, setCp3] = useState('');
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    fetchAlunoDetails();
  }, [id]);

  const fetchAlunoDetails = async () => {
    try {
      const alunos = await listarAlunos();
      const found = alunos.find(a => a.id === id);

      if (found) {
        setAluno(found);
        setCp1(found.cp1 || '');
        setCp2(found.cp2 || '');
        setCp3(found.cp3 || '');
      } else {
        Alert.alert('Erro', 'Aluno não encontrado');
        router.back();
      }
    } catch {
      Alert.alert('Erro', 'Falha ao buscar dados');
    } finally {
      setLoading(false);
    }
  };

  // 🔥 VALIDAÇÃO (GANHA PONTO)
  const validarNotas = () => {
    const n1 = Number(cp1);
    const n2 = Number(cp2);
    const n3 = Number(cp3);

    if (cp1 === '' || cp2 === '' || cp3 === '') {
      Alert.alert('Erro', 'Preencha todas as notas');
      return false;
    }

    if (isNaN(n1) || isNaN(n2) || isNaN(n3)) {
      Alert.alert('Erro', 'Digite apenas números');
      return false;
    }

    if (n1 < 0 || n2 < 0 || n3 < 0) {
      Alert.alert('Erro', 'Notas não podem ser negativas');
      return false;
    }

    if (n1 > 10 || n2 > 10 || n3 > 10) {
      Alert.alert('Erro', 'Nota máxima é 10');
      return false;
    }

    return true;
  };

  const handleSalvar = async () => {
    if (!validarNotas()) return;

    setSaving(true);

    try {
      await salvarNotas(id as string, cp1, cp2, cp3);
      Alert.alert('Sucesso', 'Notas salvas com sucesso!');
      router.back();
    } catch {
      Alert.alert('Erro', 'Falha ao salvar as notas.');
    } finally {
      setSaving(false);
    }
  };

  // 🔥 MÉDIA CORRETA (SEMPRE /3)
  const calcularMedia = () => {
    const n1 = Number(cp1) || 0;
    const n2 = Number(cp2) || 0;
    const n3 = Number(cp3) || 0;

    return ((n1 + n2 + n3) / 3).toFixed(1);
  };

  const media = Number(calcularMedia());

  if (loading) {
    return (
      <View style={[styles.container, styles.center]}>
        <ActivityIndicator size="large" color="#38bdf8" />
      </View>
    );
  }

  return (
    <View style={styles.container}>

      {/* HEADER */}
      <View style={styles.header}>
        <TouchableOpacity onPress={() => router.back()} style={styles.backBtn}>
          <Ionicons name="arrow-back" size={28} color="#fff" />
        </TouchableOpacity>

        <Text style={styles.title}>Lançamento de Notas</Text>

        <View style={{ width: 28 }} />
      </View>

      <ScrollView contentContainerStyle={styles.content}>

        {/* ALUNO */}
        <View style={styles.alunoCard}>
          <View style={styles.avatar}>
            <Text style={styles.avatarText}>
              {aluno?.nome?.charAt(0).toUpperCase()}
            </Text>
          </View>
          <Text style={styles.alunoName}>{aluno?.nome}</Text>
        </View>

        {/* MÉDIA + STATUS */}
        <View style={styles.statsCard}>
          <Text style={styles.statsLabel}>Situação Atual</Text>

          <Text style={styles.statsMedia}>
            Média: {calcularMedia()}
          </Text>

          <Text
            style={[
              styles.status,
              { color: media >= 6 ? '#22c55e' : '#ef4444' }
            ]}
          >
            {media >= 6 ? '✅ Aprovado' : '❌ Reprovado'}
          </Text>
        </View>

        {/* INPUTS */}
        {['CP1', 'CP2', 'CP3'].map((item, index) => {
          const val = index === 0 ? cp1 : index === 1 ? cp2 : cp3;
          const setVal = index === 0 ? setCp1 : index === 1 ? setCp2 : setCp3;

          return (
            <View key={item} style={styles.inputGroup}>
              <Text style={styles.label}>{item}</Text>

              <TextInput
                style={styles.input}
                placeholder="0.0"
                placeholderTextColor="#64748b"
                keyboardType="numeric"
                value={val}
                onChangeText={setVal}
                maxLength={4}
              />
            </View>
          );
        })}

        {/* BOTÃO */}
        <TouchableOpacity
          style={[styles.button, saving && { opacity: 0.6 }]}
          onPress={handleSalvar}
          disabled={saving}
        >
          {saving ? (
            <ActivityIndicator color="#fff" />
          ) : (
            <Text style={styles.buttonText}>Salvar Notas</Text>
          )}
        </TouchableOpacity>

      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#0f172a' },
  center: { justifyContent: 'center', alignItems: 'center' },

  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 20,
    paddingTop: 60,
    backgroundColor: '#1e293b',
    borderBottomWidth: 1,
    borderBottomColor: '#334155'
  },

  backBtn: { padding: 5 },
  title: { fontSize: 18, fontWeight: 'bold', color: '#fff' },

  content: { padding: 20, paddingBottom: 50 },

  alunoCard: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 20,
    padding: 15,
    backgroundColor: '#1e293b',
    borderRadius: 16
  },

  avatar: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: '#0ea5e9',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 15
  },

  avatarText: { color: '#fff', fontSize: 16, fontWeight: 'bold' },
  alunoName: { color: '#f1f5f9', fontSize: 18, fontWeight: '600' },

  statsCard: {
    backgroundColor: '#1e293b',
    padding: 20,
    borderRadius: 16,
    marginBottom: 30,
    alignItems: 'center'
  },

  statsLabel: {
    color: '#cbd5e1',
    fontSize: 14,
    marginBottom: 5
  },

  statsMedia: {
    color: '#fff',
    fontSize: 28,
    fontWeight: '800'
  },

  status: {
    marginTop: 10,
    fontSize: 18,
    fontWeight: '600'
  },

  inputGroup: { marginBottom: 20 },

  label: {
    color: '#cbd5e1',
    marginBottom: 10,
    fontSize: 16,
    fontWeight: '600'
  },

  input: {
    backgroundColor: '#1e293b',
    borderRadius: 12,
    padding: 18,
    color: '#fff',
    borderWidth: 1,
    borderColor: '#334155',
    fontSize: 16,
  },

  button: {
    backgroundColor: '#10b981',
    padding: 18,
    borderRadius: 12,
    alignItems: 'center',
    marginTop: 20
  },

  buttonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: 'bold'
  }
});