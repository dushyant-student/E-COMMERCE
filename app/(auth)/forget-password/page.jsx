"use client";

import { useState } from "react";
import Link from "next/link";
import { sendPasswordResetEmail } from "firebase/auth";
import { auth } from "@/app/lib/firebase";
import { Button } from "@heroui/react";
import toast from "react-hot-toast";



export default function ForgotPasswordPage() {
  const [email, setEmail] = useState("");
  const [loading, setLoading] = useState(false);


  async function handleSubmit(event) {
    event.preventDefault();
    setLoading(true);

    try {
      await sendPasswordResetEmail(auth, email.trim());

      toast.success("Password reset email sent. Check your inbox.");

    } catch (error) {
      toast.error(error.message || "Unable to send reset email.");
    } finally {
      setLoading(false);
    }
  }
  return (
    <main className="min-h-screen bg-gray-100 flex items-center justify-center p-5">
      <form onSubmit={handleSubmit} className="w-full max-w-md bg-white rounded-2xl p-7 flex flex-col gap-4">
        <h1 className="text-2xl font-bold">Reset password</h1>

        <p className="text-sm text-gray-500">Enter your account email and we will send you a reset link.</p>

        <input required type="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="Email address" className="border rounded-lg p-3" />

        <Button type="submit" isLoading={loading} isDisabled={loading} className="w-full bg-black text-white">
          Send reset link
        </Button>
        <Link href="/login" className="text-center text-sm text-blue-600">Back to login</Link>
      </form>
    </main>
  );
}
