"use client"

import { useEffect } from "react";
import AdminLayout from "./components/AdminLayout"
import { AuthProvider } from "@/context/AuthContext";
import { useAuth } from "@/context/AuthContext";
import { useRouter } from "next/navigation"; 
import { CircularProgress } from "@mui/material";
// import { CircularProgress } from "@nextui-org/react";

export default function layout({children}){
    return (
        <AuthProvider >
        <CheckLogin>   
        {children}
        </CheckLogin>
        </AuthProvider>  
    )
}



function CheckLogin({children}) {
    const {user , isLoading} = useAuth() ;
    const router = useRouter() ;
    
    useEffect(()=>{
        if (!user && !isLoading) {
            router.push("/login") ;
        }
    },[user , isLoading]) ;

    if (isLoading){
        return (
            <div className="h-screen w-screen flex justfy-center items-center">
                <h1>
                    <CircularProgress/>
                </h1>
            </div>
        )
    }

    if (!user)  {
        return (
            <div className="h-screen w-screen flex justfy-center items-center" >
                <h1>please login first</h1>
            </div>
        ) ;
    }


    return <AdminLayout>{children}</AdminLayout> 
    
    }; 
