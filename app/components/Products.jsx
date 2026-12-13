"use client"

import { Rating } from "@mui/material"
import Link from "next/link"
import { AuthProvider } from "@/context/AuthContext"
import FavoritesButton from "./FavoritesButton"
import AddToCartButton from "./AddToCartButton"

export default function ProductsGridView ({products}){
    return (
        <section className="w-full flex justify-center">
            <div className="flex flex-col gap-5 p-5">
                <h1 className="text-center font-bold text-semibold"> products buy</h1>
                <div className="max-w-[1400] grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-5 ">
                    {
                    (products || []).map((item)=>{
                            return <ProductCart product={item} key={item.id}/>
                    }
                    )}
                </div>
            </div>

        </section>

    )
}

export function ProductCart({product}){
   
 
    return (
        <div className="flex flex-col gap-3 border p-4 rounded-lg">
            <div className="relative">
            <Link href={`/products/${product?.id}`} className="block">
                <img src={product?.featureImageURL || "/file.svg"} className="rounded-lg h-48 w-full object-cover" alt={product?.title || "Product"} />
            </Link>
            <div className="absolute top-1 right-1">
                <AuthProvider>
                <FavoritesButton productid = {product?.id}/> 
                </AuthProvider>
            </div>
            </div>
            <Link href={`/products/${product?.id}`}>
                <h1 className="font-bold line-clamp-2 text-sm " >
                    {product?.title}
                </h1>
            </Link>
            <h2 className="text-green-500 text-sm font-semibold ">
                ₹{product?.saleprice || product?.price}{" "}
                {product?.saleprice && product?.price && Number(product.saleprice) < Number(product.price) && <span className="line-through text-xs text-gray-500">₹{product?.price}</span>}
            </h2>

           <p className="text-xs text-gray-500 line-clamp-2 min-h-[32px]">
                {product?.shortDescription}
            </p>
            
            <div className="flex gap-2">
                <Rating name="size-small" defaultValue={2} size="small" readOnly={"true"} />
                <h1 className="text-sm font-semibold textxl-gray">(0)</h1>
            </div>

            <div className="flex items-center gap-4">
                <div className="w-full">
                <Link href={`/checkout?type=buynow&productId=${product?.id}`} >
                <button className="flex-1 w-full bg-blue-500 text-white px-4 py-2 rounded-lg text-xs" >
                    Buy Now
                </button>
                </Link>
                </div>
                <AuthProvider>
                    <AddToCartButton productid={product?.id} />
                </AuthProvider>
            </div>
        </div>
    )
}