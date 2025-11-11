"use client";
import { useEffect } from "react";
import { useAuthState } from "react-firebase-hooks/auth";
import { getFirestore, doc, setDoc, serverTimestamp } from "firebase/firestore";
import { auth } from "./firebase"; 
import Sidebar from "./components/Sidebar";
import Login from "./login/page";
import Loading from "./components/Loading";

// Initialize Firestore
const db = getFirestore();

export default function Home() {
  const [user, loading] = useAuthState(auth);

  // Store user info in Firestore when they log in
  useEffect(() => {
    if (user) {
      setDoc(doc(db, "users", user.uid), {
        email: user.email,
        photoURL: user.photoURL,
        lastSeen: serverTimestamp(),
      }, { merge: true });
    }
  }, [user]);

  
  if (loading) return <Loading />;
  if (!user) return <Login />;
  
  return (
    <div>
      <Sidebar />
    </div>
  );
}
