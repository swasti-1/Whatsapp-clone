import { initializeApp } from 'firebase/app';
import { getFirestore } from 'firebase/firestore';
import { getAuth, GoogleAuthProvider, signInWithPopup } from 'firebase/auth';

// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
    apiKey: "AIzaSyDGnSdfA5Ph021AG-5Eh3lVT-fNPEstHL0",
    authDomain: "whatsapp-clone-ab192.firebaseapp.com",
    projectId: "whatsapp-clone-ab192",
    storageBucket: "whatsapp-clone-ab192.firebasestorage.app",
    messagingSenderId: "8267947383",
    appId: "1:8267947383:web:59425e82ab62a150315572",
    measurementId: "G-5VJRLQVBYB"
};

const app = initializeApp(firebaseConfig);
const db = getFirestore(app);
const auth = getAuth(app);
const provider = new GoogleAuthProvider();

export { db, auth, provider, signInWithPopup };
