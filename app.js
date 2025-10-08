import { initializeApp } from "https://www.gstatic.com/firebasejs/10.7.1/firebase-app.js";
import { getAuth, createUserWithEmailAndPassword, signInWithEmailAndPassword } from "https://www.gstatic.com/firebasejs/10.7.1/firebase-auth.js";

// Configuração do Firebase
const firebaseConfig = {
  apiKey: "AIzaSyAFKTdP7EWzp6l6Ufgr6Dl3iYOn668myQQ",
  authDomain: "agendamento-ifpb-cabedelo.firebaseapp.com",
  projectId: "agendamento-ifpb-cabedelo",
  appId: "1:955210480385:web:adabbc3a455923917c3900"
};

const app = initializeApp(firebaseConfig);
const auth = getAuth(app);

// Função de login
window.login = async function () {
  const email = document.getElementById("email").value;
  const senha = document.getElementById("senha").value;

  if (!email.endsWith("@ifpb.edu.br")) {
    alert("Acesso restrito. Use um e-mail institucional @ifpb.edu.br.");
    return;
  }

  try {
    const userCredential = await signInWithEmailAndPassword(auth, email, senha);
    alert("Login realizado: " + userCredential.user.email);
    window.location.href = "agendamentos.html";
  } catch (error) {
    alert("Erro ao logar: " + error.message);
  }
};



// Função de registro
window.registrar = async function () {
  const email = document.getElementById("email").value;
  const senha = document.getElementById("senha").value;

  if (!email.endsWith("@ifpb.edu.br")) {
    alert("Registro bloqueado. Use um e-mail institucional @ifpb.edu.br.");
    return;
  }

  try {
    const userCredential = await createUserWithEmailAndPassword(auth, email, senha);
    alert("Usuário registrado: " + userCredential.user.email);
  } catch (error) {
    alert("Erro ao registrar: " + error.message);
  }
};
import { GoogleAuthProvider, signInWithPopup, signOut } from "https://www.gstatic.com/firebasejs/10.7.1/firebase-auth.js";

const provider = new GoogleAuthProvider();

window.loginGoogle = async function () {
  try {
    const result = await signInWithPopup(auth, provider);
    const email = result.user.email;

    if (!email.endsWith("@ifpb.edu.br")) {
      alert("Acesso negado. Use um e-mail institucional @ifpb.edu.br.");
      await signOut(auth);
      return;
    }

    alert("Login autorizado: " + email);
    window.location.href = "agendamentos.html";
  } catch (error) {
    alert("Erro ao autenticar com Google: " + error.message);
  }
};
