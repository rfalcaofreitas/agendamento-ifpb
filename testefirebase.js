import { db } from './firebase.js';
import { collection, addDoc } from 'firebase/firestore';

async function testarConexao() {
  try {
    const docRef = await addDoc(collection(db, "teste"), {
      nome: "Rodrigo",
      criadoEm: new Date()
    });
    console.log("Documento criado com ID:", docRef.id);
  } catch (e) {
    console.error("Erro ao criar documento:", e);
  }
}

testarConexao();
