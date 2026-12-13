'use client';
import { GoogleAuthProvider, signInWithPopup } from "firebase/auth";
import { auth } from "../lib/firebase";
const provider = new GoogleAuthProvider();

export default function LoginButton() {
  const handleLogin = async () => {
    await signInWithPopup(auth, provider);
  };

  return <button onClick={handleLogin}>Login</button>;
}