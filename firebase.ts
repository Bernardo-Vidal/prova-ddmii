import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyDsfQrT_Wo156iEvlseQI1CWfbmaFURHNk",
  authDomain: "projeto-ddmii.firebaseapp.com",
  projectId: "projeto-ddmii",
  storageBucket: "projeto-ddmii.firebasestorage.app",
  messagingSenderId: "996507197593",
  appId: "1:996507197593:web:5f54f375a1ba82833d9808"
};

const app = initializeApp(firebaseConfig);

const db = getFirestore(app)

const auth = getAuth(app);

export {auth, db}