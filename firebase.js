import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";
import { getStorage } from "firebase/storage";

// para React Native Auth persistence
import { initializeAuth, getReactNativePersistence } from "firebase/auth";
import AsyncStorage from "@react-native-async-storage/async-storage";

const firebaseConfig = {
  apiKey: "AIzaSyAM5KqEXil_AyDdba44OGOnvDSrIWpR_1o",
  authDomain: "meuprojetodesenrolado.firebaseapp.com",
  projectId: "meuprojetodesenrolado",
  storageBucket: "meuprojetodesenrolado.firebasestorage.app",
  messagingSenderId: "1004537505116",
  appId: "1:1004537505116:web:0a22cf8e7efdce3c0d8d99"
};

const app = initializeApp(firebaseConfig);

// Firestore + Storage normais
export const db = getFirestore(app);
export const storage = getStorage(app);

// Inicializa Auth com persistência em AsyncStorage (React Native)
export const auth = initializeAuth(app, {
  persistence: getReactNativePersistence(AsyncStorage)
});

// debug
console.log("firebase.js carregado — db:", !!db, "storage:", !!storage, "auth:", !!auth);
