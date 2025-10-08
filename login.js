import { auth } from './firebase.js';
import { createUserWithEmailAndPassword, signInWithEmailAndPassword } from 'firebase/auth';

// Função para registrar novo usuário
async function registrar(email, senha) {
  try {
    const userCredential = await createUserWithEmailAndPassword(auth, email, senha);
    console.log("Usuário registrado:", userCredential.user.email);
  } catch (error) {
    console.error("Erro ao registrar:", error.message);
  }
}

// Função para login
async function login(email, senha) {
  try {
    const userCredential = await signInWithEmailAndPassword(auth, email, senha);
    console.log("Login realizado:", userCredential.user.email);
  } catch (error) {
    console.error("Erro ao logar:", error.message);
  }
}

// Teste: troque por e-mail e senha reais
const email = "rodrigo.freitas@ifpb.edu.br";
const senha = "123456";

registrar(email, senha); // ❌ desativa o registro
login(email, senha); // ✅ ativa o login
