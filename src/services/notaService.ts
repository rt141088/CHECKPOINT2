import { getFirestore, collection, addDoc, getDocs } from "firebase/firestore";
import { app } from "./firebaseConfig";
const db = getFirestore(app);
export const adicionarNota = async (aluno: string, nota: number) => {
  return await addDoc(collection(db, "notas"), { aluno, nota });
};
export const listarNotas = async () => {
  const querySnapshot = await getDocs(collection(db, "notas"));
  return querySnapshot.docs.map(doc => doc.data());
};
