'use client'

import { createContext, useContext, useEffect, useMemo, useState,} from "react";
import { onAuthStateChanged } from "firebase/auth";
import { auth } from "../app/lib/firebase";

const AuthContext = createContext(null);

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(undefined);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
      setUser(currentUser);
    });

    return () => unsubscribe();
  }, []);

  const value = useMemo(() => ({
    user,
    isLoading: user === undefined,
    isAuthenticated: !!user,
  }), [user]);

  // console.log(user,"user in Authcontex....")


  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);

  if (!context) {
    throw new Error("useAuth must be used inside AuthProvider");
  }

  return context;
};
