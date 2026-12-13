
"use client";

import { useEffect, useState } from "react";
import { doc, setDoc } from "firebase/firestore";
import { updateProfile, signOut } from "firebase/auth";

import { auth, db } from "@/app/lib/firebase";
import { useAuth } from "@/context/AuthContext";

import { Button } from "@heroui/react";
import { useRouter } from "next/navigation";
import toast from "react-hot-toast";

import {
  User,
  Mail,
  LogOut,
  Pencil,
  Save,
  ChefHat,
  ShieldCheck,
  X,
} from "lucide-react";

export default function AccountPage() {
  const { user } = useAuth();
  const router = useRouter();

  const [name, setName] = useState(user?.displayName || "");
  const [saving, setSaving] = useState(false);
  const [editing, setEditing] = useState(false);

  // Update name when user changes
  useEffect(() => {
    setName(user?.displayName || "");
  }, [user]);

  // Save Profile
  async function saveProfile(event) {
    event.preventDefault();

    if (!name.trim()) {
      return toast.error("Name is required.");
    }

    if (!auth.currentUser || !user?.uid) return;

    setSaving(true);

    try {
      // Update Firebase Authentication profile
      await updateProfile(auth.currentUser, {
        displayName: name.trim(),
      });

      // Update Firestore user document
      await setDoc(
        doc(db, "users", user.uid),
        {
          name: name.trim(),
          email: user.email || "",
        },
        { merge: true }
      );

      toast.success("Profile updated successfully.");

      setEditing(false);
    } catch (error) {
      console.error("Profile update error:", error);
      toast.error(error.message || "Unable to update profile.");
    } finally {
      setSaving(false);
    }
  }

  // Logout
  async function handleLogout() {
    try {
      await signOut(auth);
      router.replace("/login");
    } catch (error) {
      toast.error(error.message || "Logout failed.");
    }
  }

  return (
    <main className="min-h-screen bg-[#f8f9fb] px-4 py-8 md:px-8">

      <div className="mx-auto max-w-6xl">

        {/* Header */}
        <div className="mb-8 flex flex-wrap items-center justify-between gap-4">

          <div>
            <p className="mb-2 text-xs font-bold tracking-widest text-orange-500">
              MY ACCOUNT / PROFILE
            </p>

            <h1 className="text-3xl font-bold tracking-tight text-gray-900">
              My Account
            </h1>

            <p className="mt-2 text-sm text-gray-500">
              Manage your personal information and account settings.
            </p>
          </div>

          <Button
            variant="bordered"
            onPress={handleLogout}
            className="rounded-xl border-red-200 text-red-500 hover:bg-red-50"
          >
            <LogOut size={17} />
            Logout
          </Button>

        </div>

        {/* Profile Card */}
        <section className="overflow-hidden rounded-3xl border border-gray-100 bg-white shadow-sm">

          {/* Banner */}
          <div className="relative h-36 bg-gradient-to-r from-orange-400 via-orange-500 to-amber-400">

            <div className="absolute right-8 top-7 opacity-20">
              <ChefHat size={100} color="white" />
            </div>

          </div>

          <div className="relative px-6 pb-7 md:px-9">

            {/* Profile Image and Edit Button */}
            <div className="-mt-14 flex flex-wrap items-end justify-between gap-4">

              <div className="flex h-28 w-28 items-center justify-center overflow-hidden rounded-full border-4 border-white bg-orange-100 text-4xl font-bold text-orange-600 shadow-md">

                {user?.photoURL ? (
                  <img
                    src={user.photoURL}
                    alt="Profile"
                    className="h-full w-full object-cover"
                  />
                ) : (
                  (name?.trim()?.charAt(0) || "U").toUpperCase()
                )}

              </div>

              <button
                type="button"
                onClick={() => setEditing(!editing)}
                className="flex items-center gap-2 rounded-xl bg-orange-500 px-5 py-3 text-sm font-semibold text-white transition hover:bg-orange-600"
              >
                {editing ? <X size={17} /> : <Pencil size={17} />}

                {editing ? "Cancel" : "Edit Profile"}
              </button>

            </div>

            {/* User Information */}
            <div className="mt-4">

              <h2 className="text-2xl font-bold text-gray-900">
                {user?.displayName || name || "User"}
              </h2>

              <p className="mt-1 text-gray-500">
                Welcome back! Happy shopping.
              </p>

              <div className="mt-4 flex flex-wrap gap-4 text-sm text-gray-500">

                <span className="flex items-center gap-2">
                  <Mail size={16} />
                  {user?.email || "No email available"}
                </span>

                <span className="flex items-center gap-2">
                  <ShieldCheck size={16} className="text-green-500" />
                  Account Active
                </span>

              </div>

            </div>

          </div>

        </section>

        {/* Account Statistics */}
        <section className="mt-7 grid grid-cols-1 gap-4 sm:grid-cols-2">

          {/* Account Status */}
          <div className="rounded-2xl border border-gray-100 bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-md">

            <div className="flex items-center justify-between">

              <div>
                <p className="text-sm font-medium text-gray-500">
                  Account Status
                </p>

                <h3 className="mt-2 text-2xl font-bold text-gray-900">
                  Active
                </h3>
              </div>

              <div className="rounded-xl bg-green-50 p-3 text-green-600">
                <ShieldCheck size={25} />
              </div>

            </div>

          </div>

          {/* Customer */}
          <div className="rounded-2xl border border-gray-100 bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-md">

            <div className="flex items-center justify-between">

              <div>
                <p className="text-sm font-medium text-gray-500">
                  Account Type
                </p>

                <h3 className="mt-2 text-2xl font-bold text-gray-900">
                  Customer
                </h3>
              </div>

              <div className="rounded-xl bg-orange-50 p-3 text-orange-600">
                <User size={25} />
              </div>

            </div>

          </div>

        </section>

        {/* Main Content */}
        <section className="mt-8">

          {/* Profile Details */}
          <div className="rounded-2xl border border-gray-100 bg-white p-6 shadow-sm md:p-8">

            <div className="mb-6">

              <h3 className="text-xl font-bold text-gray-900">
                Profile Details
              </h3>

              <p className="mt-1 text-sm text-gray-500">
                Manage your personal information.
              </p>

            </div>

            <form onSubmit={saveProfile} className="max-w-2xl space-y-5">

              {/* Full Name */}
              <div>

                <label className="mb-2 block text-sm font-semibold text-gray-700">
                  Full Name
                </label>

                <div className="flex items-center gap-3 rounded-xl border border-gray-200 px-4 py-3 focus-within:border-orange-400">

                  <User size={18} className="text-gray-400" />

                  <input
                    type="text"
                    value={name}
                    disabled={!editing}
                    onChange={(e) => setName(e.target.value)}
                    className="w-full bg-transparent text-sm text-gray-800 outline-none disabled:text-gray-500"
                    placeholder="Enter your name"
                  />

                </div>

              </div>

              {/* Email */}
              <div>

                <label className="mb-2 block text-sm font-semibold text-gray-700">
                  Email Address
                </label>

                <div className="flex items-center gap-3 rounded-xl border border-gray-200 bg-gray-50 px-4 py-3">

                  <Mail size={18} className="text-gray-400" />

                  <input
                    type="email"
                    value={user?.email || ""}
                    readOnly
                    className="w-full bg-transparent text-sm text-gray-500 outline-none"
                  />

                </div>

              </div>

              {/* Save Button */}
              {editing && (
                <div className="flex flex-wrap gap-3">

                  <Button
                    type="submit"
                    isLoading={saving}
                    isDisabled={saving}
                    className="rounded-xl bg-orange-500 px-6 font-semibold text-white hover:bg-orange-600"
                  >
                    <Save size={17} />
                    Save Changes
                  </Button>

                  <Button
                    type="button"
                    variant="bordered"
                    onPress={() => {
                      setName(user?.displayName || "");
                      setEditing(false);
                    }}
                    className="rounded-xl"
                  >
                    Cancel
                  </Button>

                </div>
              )}

            </form>

            {/* Security Information */}
            <div className="mt-8 max-w-2xl rounded-xl bg-orange-50 p-4">

              <div className="flex items-center gap-2 text-orange-600">

                <ShieldCheck size={19} />

                <p className="text-sm font-semibold">
                  Your account is secure
                </p>

              </div>

              <p className="mt-2 text-xs leading-5 text-gray-500">
                Your account information is securely managed through Firebase.
              </p>

            </div>

          </div>

        </section>

        {/* Footer */}
        <footer className="mt-8 rounded-2xl bg-orange-50 p-6 text-center">

          <ChefHat size={30} className="mx-auto mb-2 text-orange-500" />

          <h3 className="font-bold text-gray-900">
            Thank you for shopping with us!
          </h3>

          <p className="mt-1 text-sm text-gray-500">
            We appreciate your trust and support.
          </p>

        </footer>

      </div>

    </main>
  );
}
