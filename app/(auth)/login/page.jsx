
"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";

import {
  GoogleAuthProvider,
  signInWithEmailAndPassword,
  signInWithPopup,
} from "firebase/auth";

import {
  doc,
  getDoc,
  serverTimestamp,
  setDoc,
} from "firebase/firestore";

import { auth, db } from "@/app/lib/firebase";
import { useAuth } from "@/context/AuthContext";

import { Button } from "@heroui/react";
import toast from "react-hot-toast";

import {
  Eye,
  EyeOff,
  Mail,
  Lock,
  ShoppingBag,
  ArrowRight,
  ShieldCheck,
} from "lucide-react";

export default function LoginPage() {
  const { user } = useAuth();
  const router = useRouter();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);

  // Redirect authenticated user
  useEffect(() => {
    if (user) {
      router.replace("/");
    }
  }, [user, router]);

  // Firebase error messages
  const getErrorMessage = (error) => {
    switch (error.code) {
      case "auth/invalid-email":
        return "Please enter a valid email address.";

      case "auth/user-not-found":
      case "auth/invalid-credential":
      case "auth/wrong-password":
        return "Invalid email or password.";

      case "auth/user-disabled":
        return "Your account has been disabled.";

      case "auth/too-many-requests":
        return "Too many attempts. Please try again later.";

      case "auth/popup-closed-by-user":
        return "Google login was cancelled.";

      case "auth/popup-blocked":
        return "Please allow popups in your browser.";

      case "auth/network-request-failed":
        return "Network error. Please check your connection.";

      default:
        return "Something went wrong. Please try again.";
    }
  };

  // Email Login
  async function handleEmailLogin(event) {
    event.preventDefault();

    if (loading) return;

    setLoading(true);

    try {
      await signInWithEmailAndPassword(
        auth,
        email.trim(),
        password
      );

      toast.success("Welcome back!");

      router.replace("/");
    } catch (error) {
      console.error("Login error:", error);
      toast.error(getErrorMessage(error));
    } finally {
      setLoading(false);
    }
  }

  // Google Login
  async function handleGoogleLogin() {
    if (loading) return;

    setLoading(true);

    try {
      const provider = new GoogleAuthProvider();

      provider.setCustomParameters({
        prompt: "select_account",
      });

      const result = await signInWithPopup(auth, provider);
      const currentUser = result.user;

      const userRef = doc(db, "users", currentUser.uid);
      const existing = await getDoc(userRef);

      if (!existing.exists()) {
        await setDoc(userRef, {
          uid: currentUser.uid,
          name: currentUser.displayName || "",
          email: currentUser.email || "",
          photoURL: currentUser.photoURL || "",
          createdAt: serverTimestamp(),
          carts: [],
          favorites: [],
        });
      }

      toast.success("Google login successful!");

      router.replace("/");
    } catch (error) {
      console.error("Google login error:", error);
      toast.error(getErrorMessage(error));
    } finally {
      setLoading(false);
    }
  }

  return (
    <main className="min-h-screen bg-[#f8f9fb] flex items-center justify-center p-4 md:p-8">

      <div className="w-full max-w-5xl grid md:grid-cols-2 overflow-hidden rounded-3xl bg-white shadow-xl border border-gray-100">

        {/* Left Side - Branding */}
        <section className="hidden md:flex flex-col justify-between bg-gradient-to-br from-orange-500 via-orange-500 to-amber-400 p-10 text-white">

          <div>
            <img
              src="/svgs/web_logo.png"
              alt="Store Logo"
              className="h-12 w-auto object-contain"
            />

            <div className="mt-24">

              <div className="mb-6 flex h-16 w-16 items-center justify-center rounded-2xl bg-white/20">
                <ShoppingBag size={32} />
              </div>

              <h1 className="text-4xl font-bold leading-tight">
                Welcome to your
                <br />
                shopping world.
              </h1>

              <p className="mt-5 max-w-sm text-sm leading-7 text-orange-50">
                Discover amazing products, enjoy a smooth shopping
                experience and keep everything you love in one place.
              </p>

            </div>
          </div>

          <div className="flex items-center gap-3 text-sm text-orange-50">

            <ShieldCheck size={20} />

            <span>
              Safe and secure shopping experience
            </span>

          </div>

        </section>

        {/* Right Side - Login Form */}
        <section className="flex flex-col justify-center p-6 sm:p-10 md:p-12">

          {/* Mobile Logo */}
          <div className="mb-8 md:hidden">
            <img
              src="/svgs/web_logo.png"
              alt="Store Logo"
              className="h-10 w-auto object-contain"
            />
          </div>

          {/* Heading */}
          <div className="mb-8">

            <p className="mb-3 text-sm font-semibold text-orange-500">
              WELCOME BACK
            </p>

            <h2 className="text-3xl font-bold tracking-tight text-gray-900">
              Login to your account
            </h2>

            <p className="mt-3 text-sm text-gray-500">
              Enter your details to access your account.
            </p>

          </div>

          {/* Login Form */}
          <form
            onSubmit={handleEmailLogin}
            className="flex flex-col gap-5"
          >

            {/* Email */}
            <div>

              <label
                htmlFor="email"
                className="mb-2 block text-sm font-semibold text-gray-700"
              >
                Email Address
              </label>

              <div className="flex items-center gap-3 rounded-xl border border-gray-200 px-4 transition focus-within:border-orange-400 focus-within:ring-2 focus-within:ring-orange-100">

                <Mail size={19} className="text-gray-400" />

                <input
                  id="email"
                  type="email"
                  autoComplete="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Enter your email"
                  className="w-full py-3.5 text-sm outline-none"
                />

              </div>

            </div>

            {/* Password */}
            <div>

              <div className="mb-2 flex items-center justify-between">

                <label
                  htmlFor="password"
                  className="text-sm font-semibold text-gray-700"
                >
                  Password
                </label>

                <Link
                  href="/forget-password"
                  className="text-xs font-semibold text-orange-500 hover:text-orange-600"
                >
                  Forgot password?
                </Link>

              </div>

              <div className="flex items-center gap-3 rounded-xl border border-gray-200 px-4 transition focus-within:border-orange-400 focus-within:ring-2 focus-within:ring-orange-100">

                <Lock size={19} className="text-gray-400" />

                <input
                  id="password"
                  type={showPassword ? "text" : "password"}
                  autoComplete="current-password"
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Enter your password"
                  className="w-full py-3.5 text-sm outline-none"
                />

                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="text-gray-400 hover:text-gray-700"
                  aria-label={showPassword ? "Hide password" : "Show password"}
                >
                  {showPassword ? (
                    <EyeOff size={19} />
                  ) : (
                    <Eye size={19} />
                  )}
                </button>

              </div>

            </div>

            {/* Login Button */}
            <Button
              type="submit"
              isLoading={loading}
              isDisabled={loading}
              className="mt-2 h-12 w-full rounded-xl bg-orange-500 font-semibold text-white shadow-md shadow-orange-100 transition hover:bg-orange-600"
            >
              Login to Account
              {!loading && <ArrowRight size={18} />}
            </Button>

          </form>

          {/* Divider */}
          <div className="my-6 flex items-center gap-4">

            <div className="h-px flex-1 bg-gray-200" />

            <span className="text-xs text-gray-400">
              OR CONTINUE WITH
            </span>

            <div className="h-px flex-1 bg-gray-200" />

          </div>

          {/* Google Login */}
          <Button
            type="button"
            onPress={handleGoogleLogin}
            isDisabled={loading}
            variant="bordered"
            className="h-12 w-full rounded-xl border-gray-200 bg-white font-semibold text-gray-700 hover:bg-gray-50"
          >

            <svg
              width="20"
              height="20"
              viewBox="0 0 48 48"
              aria-hidden="true"
            >
              <path fill="#FFC107" d="M43.6 20.5H42V20H24v8h11.3C33.7 32.7 29.3 36 24 36c-6.6 0-12-5.4-12-12s5.4-12 12-12c3 0 5.7 1.1 7.8 3l5.7-5.7C34.1 5.2 29.3 3 24 3 12.4 3 3 12.4 3 24s9.4 21 21 21 21-9.4 21-21c0-1.2-.1-2.3-.4-3.5Z" />
              <path fill="#FF3D00" d="m6 14.7 6.6 4.8C14.4 15 18.8 12 24 12c3 0 5.7 1.1 7.8 3l5.7-5.7C34.1 5.2 29.3 3 24 3 16 3 9.1 7.5 6 14.7Z" />
              <path fill="#4CAF50" d="M24 45c5.2 0 10-2 13.5-5.3l-6.2-5.2C29.3 36 26.8 37 24 37c-5.3 0-9.7-3.3-11.3-8l-6.6 5.1C9.2 40.9 16 45 24 45Z" />
              <path fill="#1976D2" d="M43.6 20.5H42V20H24v8h11.3c-.8 2.4-2.4 4.4-4.5 5.8l6.2 5.2C40.8 35.2 45 29.9 45 24c0-1.2-.1-2.3-.4-3.5Z" />
            </svg>

            Continue with Google

          </Button>

          {/* Signup */}
          <p className="mt-8 text-center text-sm text-gray-500">

            Don't have an account?{" "}

            <Link
              href="/sign-up"
              className="font-semibold text-orange-500 hover:text-orange-600"
            >
              Create account
            </Link>

          </p>

          {/* Footer */}
          <div className="mt-8 flex items-center justify-center gap-2 text-xs text-gray-400">

            <ShieldCheck size={15} />

            Secure login powered by Firebase

          </div>

        </section>

      </div>

    </main>
  );
}
