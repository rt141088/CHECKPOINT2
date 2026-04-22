const salvarNotas = async () => {
  try {
    setLoading(true);

    await addDoc(collection(db, "notas"), {
      nome: "rafael terra",
      cp1: Number(cp1),
      cp2: Number(cp2),
      cp3: Number(cp3),
      media: (Number(cp1) + Number(cp2) + Number(cp3)) / 3
    });

    alert("Notas salvas com sucesso!");
  } catch (error) {
    console.log("ERRO:", error);
    alert("Erro ao salvar");
  } finally {
    setLoading(false); 
  }
};