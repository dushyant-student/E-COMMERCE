"use client"
import { signOut } from 'firebase/auth';
import { LogOut } from 'lucide-react';
import React from 'react'
import { auth } from '../lib/firebase';
import toast from 'react-hot-toast';


export default function LogoutButton() {
    
  return (
    <button className="flex gap-2 items-center hover:bg-gray-200 rounded-xl p-2 " >
                    <LogOut onClick={async () => {
                        if (!confirm("Are you sure?")) return ;
                        try {
                            await toast.promise(signOut(auth), {
                                error :(e)=> e?.message,
                                loading : "Logging out",
                                success : "Logged out successfully"
                            })
                        }catch (error) {
                            toast.error(error?.message || "An error occurred while logging out");
                        }   
    
                    }}  className='h-5 w-5 flex justify-center items-center rounded-full hover:bg-gray-100' /> 
                </button>
  )
}
