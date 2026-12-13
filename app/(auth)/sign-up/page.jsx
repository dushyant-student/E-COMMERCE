"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { createUserWithEmailAndPassword, updateProfile } from "firebase/auth";
import { doc, serverTimestamp, setDoc } from "firebase/firestore";
import { auth, db } from "@/app/lib/firebase";
import { Button } from "@heroui/react";
import toast from "react-hot-toast";

export default function SignUpPage() {
  const router = useRouter();
  const [form, setForm] = useState({ name: "", email: "", password: "", confirmPassword: "" });
  const [loading, setLoading] = useState(false);
  const change = (key) => (event) => setForm((old) => ({ ...old, [key]: event.target.value }));

  async function handleSubmit(event) {

    event.preventDefault();

    if (form.password.length < 6) {
      return toast.error("Password must contain at least 6 characters.");
    }

    if (form.password !== form.confirmPassword) {
      return toast.error("Passwords do not match.");
    }


    setLoading(true);

    try {
      const credential = await createUserWithEmailAndPassword(auth, form.email.trim(), form.password);

      await updateProfile(credential.user, { displayName: form.name.trim() });

      await setDoc(doc(db, "users", credential.user.uid), {
        uid: credential.user.uid,
        name: form.name.trim(),
        email: form.email.trim(),
        createdAt: serverTimestamp(),
        carts: [],
        favorites: [],
      }, { merge: true });

      toast.success("Account created successfully.");
      router.replace("/");


    } catch (error) {
      toast.error(error.message || "Unable to create account.");

    } finally {
      setLoading(false);
    }
  }

  return <main className="min-h-screen bg-gray-100 flex items-center justify-center p-5">
    <form onSubmit={handleSubmit} className="w-full max-w-md bg-white rounded-2xl shadow-sm p-7 flex flex-col gap-4">
      <h1 className="text-2xl font-bold">Create your account</h1>
      <p className="text-sm text-gray-500">Sign up to save favorites and place orders.</p>
      <input required autoComplete="name" value={form.name} onChange={change("name")} placeholder="Full name" className="border rounded-lg p-3" />
      <input required type="email" autoComplete="email" value={form.email} onChange={change("email")} placeholder="Email address" className="border rounded-lg p-3" />
      <input required type="password" minLength={6} autoComplete="new-password" value={form.password} onChange={change("password")} placeholder="Password (at least 6 characters)" className="border rounded-lg p-3" />
      <input required type="password" minLength={6} autoComplete="new-password" value={form.confirmPassword} onChange={change("confirmPassword")} placeholder="Confirm password" className="border rounded-lg p-3" />
      <Button type="submit" isLoading={loading} isDisabled={loading} className="w-full bg-black text-white">
        Create account
      </Button>
      <p className="text-sm text-center">Already registered?
        <Link className="text-blue-600" href="/login">Login</Link>
      </p>
    </form>
  </main>;
}
