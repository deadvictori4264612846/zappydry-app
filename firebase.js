import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";
import { getStorage } from "firebase/storage";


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


export const db = getFirestore(app);
export const storage = getStorage(app);


export const auth = initializeAuth(app, {
  persistence: getReactNativePersistence(AsyncStorage)
});


console.log("firebase.js carregado — db:", !!db, "storage:", !!storage, "auth:", !!auth);
