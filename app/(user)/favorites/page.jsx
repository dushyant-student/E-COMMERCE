"use client"

import { CircularProgress } from "@mui/material";
import { ProductCart } from "@/app/components/Products";
import {  useProduct } from "@/app/lib/firestore/products/read";
import { useUser } from "@/app/lib/firestore/user/read";
import { useAuth } from "@/context/AuthContext"

export default function page(){
    const {user } = useAuth();
    const {data ,isLoading} = useUser({uid : user?.uid})
    

    if (isLoading){
            return (
                <div className="p-10 flex w-full justify-center">
                    <CircularProgress/>
                </div>
            )
        }

        

    return (
        <main className="flex flex-wrap gap-3 justify-center items-center p-5">
            <h1 className="text-2xl font-semibold ">Favorites</h1>
            {
                (!data?.favorites || data?.favorites.length === 0) && (
                    <div className="flex flex-col gap-5 justify-center items-center h-full w-full py-20">
                        <div className="flex justify-center">
                            <img className="h-50" src="/svgs/Empty.svg" alt="" />
                        </div>
                        <h1 className="text-gray-600 font-semibold"> Please Product TO Favorites </h1>
                    </div>
                )
            }
            <div className="p-5 w-full max-w-225 gap-4 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 ">
                {data?.favorites?.map((productid)=>{
                   
                     return <ProductItem productid = {productid} key={productid} />
                })}
            </div>
        </main>
    )
}



function ProductItem({productid}){

    const {data :product } = useProduct({productid: productid})
    
    return <ProductCart product={product} />

}