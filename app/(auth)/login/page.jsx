"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { GoogleAuthProvider, signInWithEmailAndPassword, signInWithPopup } from "firebase/auth";
import { doc, getDoc, serverTimestamp, setDoc } from "firebase/firestore";
import { auth, db } from "@/app/lib/firebase";
import { useAuth } from "@/context/AuthContext";
import { Button } from "@heroui/react";
import toast from "react-hot-toast";



export default function LoginPage() {
  const { user } = useAuth();
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);


  useEffect(() => { if (user) router.replace("/"); }, [user, router]);

  async function handleEmailLogin(event) {
    event.preventDefault(); setLoading(true);

    try {
      await signInWithEmailAndPassword(auth, email.trim(), password);
      toast.success("Logged in successfully."); router.replace("/");

    } catch (error) {
      toast.error(error.message || "Unable to login.");

    } finally {
      setLoading(false);
    }
  }


  async function handleGoogleLogin() {
    setLoading(true);
    try {
      const result = await signInWithPopup(auth, new GoogleAuthProvider());
      const userRef = doc(db, "users", result.user.uid);
      const existing = await getDoc(userRef);


      if (!existing.exists()) {
        await setDoc(userRef, {
          uid: result.user.uid, name: result.user.displayName
            || "", email: result.user.email
              || "", createdAt: serverTimestamp(), carts: [], favorites: []
        });

      }

      router.replace("/");


    } catch (error) {
      toast.error(error.message
        || "Google sign-in failed.");

    } finally {
      setLoading(false);
    }
  }
  return <main className="w-full flex justify-center items-center bg-gray-100 p-5 min-h-screen">
    <section className="bg-white p-7 md:p-10 rounded-2xl shadow-sm w-full max-w-md flex flex-col gap-4">

      <img className="h-12 w-fit" src="/logo.png" alt="Store logo" />
      <h1 className="text-2xl font-bold">Login to your account</h1>


      <form onSubmit={handleEmailLogin} className="flex flex-col gap-4">
        <input required type="email" autoComplete="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="Email" className="w-full border p-3 rounded-lg" />
        <input required type="password" autoComplete="current-password" value={password} onChange={(e) => setPassword(e.target.value)} placeholder="Password" className="w-full border p-3 rounded-lg" />
        <Button type="submit" isLoading={loading} isDisabled={loading} className="w-full bg-black text-white">
          Login
        </Button>
      </form>


      <Button onClick={handleGoogleLogin} isDisabled={loading} variant="bordered" className="w-full">Continue with Google</Button>
      <div className="flex justify-between text-sm">
        <Link href="/sign-up" className="text-blue-600">Create account</Link>
        <Link href="/forget-password" className="text-blue-600">Forgot password?</Link>
      </div>
    </section>
  </main>;
}
