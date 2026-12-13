"use client"

import { useUser } from '@/app/lib/firestore/user/read';
import { useAuth } from '@/context/AuthContext';
import { CircularProgress } from '@mui/material';
import { useSearchParams } from 'next/navigation'
import React from 'react'

function layout({children}) {
    const searchParams = useSearchParams();
    const type = searchParams.get("productid")
    const {user} = useAuth()
    const {data ,error, isLoading} = useUser({uid:user?.uid})
    if (isLoading){
        return (
            <div>
                <CircularProgress/>
            </div>
        )
    }


    if(error){
        return (
            <div>
                {error}
            </div>
        )
    }


    if(type == "cart" && (!data?.carts || data?.carts?.length === 0)){
        return <div>
            <h2>
                your cart is Empty
            </h2>
        </div>
    }


     if (type === "buynow" && !productid){
        return(
            <div>
                <h2>Product Not Found</h2>
            </div>
        )
     }


  return (
    <>
    {children}
    </>

  )
}



export default layout