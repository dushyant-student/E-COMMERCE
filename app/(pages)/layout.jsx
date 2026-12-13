import React from "react";
import Footer from "../components/Footer";
import Header from "../components/Header";
import { AuthProvider } from "@/context/AuthContext";

export default function Layout({ children }) {
  return (
    <AuthProvider>
      <main className="min-h-screen flex flex-col">
        <Header />

        <div className="flex-1">
          {children}
        </div>

        <Footer />
      </main>
    </AuthProvider>
  );
}