import { collection, addDoc, getDocs, doc, deleteDoc, updateDoc } from "firebase/firestore";
import { db } from "./firebaseConfig";

export interface Aluno {
  id: string;
  nome: string;
  cp1?: string;
  cp2?: string;
  cp3?: string;
}

const alunosCollection = collection(db, "alunos");

export const listarAlunos = async (): Promise<Aluno[]> => {
  const querySnapshot = await getDocs(alunosCollection);
  return querySnapshot.docs.map(doc => ({
    id: doc.id,
    ...doc.data()
  })) as Aluno[];
};

export const cadastrarAluno = async (nome: string) => {
  return await addDoc(alunosCollection, { nome, cp1: '', cp2: '', cp3: '' });
};

export const deletarAluno = async (id: string) => {
  await deleteDoc(doc(db, 'alunos', id));
};

export const salvarNotas = async (id: string, cp1: string, cp2: string, cp3: string) => {
  const alunoDoc = doc(db, "alunos", id);
  await updateDoc(alunoDoc, { cp1, cp2, cp3 });
};
