import { initializeApp } from "firebase/app";
import { getAuth, GoogleAuthProvider } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyDufYp2969m-15ZumBox7SBxAiBZSe5njY",
  authDomain: "talksy-acea2.firebaseapp.com",
  projectId: "talksy-acea2",
  storageBucket: "talksy-acea2.appspot.com",  // corrected here
  messagingSenderId: "658136371577",
  appId: "1:658136371577:web:aabaea3bfa9dfeb89b1fa8",
  measurementId: "G-N3F41DXHGN"
};

const app = initializeApp(firebaseConfig);
const auth = getAuth(app);
const provider = new GoogleAuthProvider();
const db = getFirestore(app);

export { auth, provider, db };
