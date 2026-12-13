"use client"
import React from 'react'
import Header from '../components/Header'
import Footer from '../components/Footer'
import { AuthProvider, useAuth } from '@/context/AuthContext'
import { CircularProgress } from '@mui/material'
import { Button } from '@heroui/react'
import Link from 'next/link'

export default function layout({children}) {
  return (
    <main>
      <Header/>

      <AuthProvider>
        <UserChecking>
          <section className='min-h-screen'>
              {children}
          </section>
        </UserChecking>
      </AuthProvider>

    <Footer/>

    </main>
  )
}

function UserChecking({children}){
    const {user ,isLoading} = useAuth();
    if (isLoading){
      return (
        <div className='h-96 w-full flex justify-center items-center'>
          <CircularProgress/>
        </div>
      )
    }
    if (!user){
      return (
        <div className='h-screen w-full flex justify-center items-center'>
          {/* <h1>Please Login</h1> */}
          <Link href={"/login"}>
            <button className="text-white bg-blue-500 px-4 py-2 rounded-xl ">
              please Login
            </button>
          </Link>
        </div>
      )
    }


  return <>
  {children}
  </>
}