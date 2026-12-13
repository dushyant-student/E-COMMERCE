"use client"

import { useProduct } from "@/app/lib/firestore/products/read";
import { useUser } from "@/app/lib/firestore/user/read";
import { UpdateCarts } from "@/app/lib/firestore/user/write";
import { useAuth } from "@/context/AuthContext"
import { Button } from "@heroui/react";
import { CircularProgress } from "@mui/material";
import { Minus, Plus, X } from "lucide-react";
import Link from "next/link";
import { useState } from "react";

export default function page() {
    const { user } = useAuth();
    const { data, isLoading } = useUser({ uid: user?.uid })
   
    if (isLoading) {
        return (
            <div className="p-10 flex w-full justify-center">
                <CircularProgress />
            </div>
        )
    }

    return (
        <main className="flex flex-col justify-center items-center p-5">
            <div>
            <h1 className="text-2xl font-semibold ">carts !</h1>
            {
                (!(data?.carts) || (data?.carts)?.length === 0) && (
                    <div className="flex flex-col gap-5 justify-center items-center h-full w-full py-20">
                        <div className="flex justify-center">
                            <img className="h-50" src="/svgs/Empty.svg" alt="" />
                        </div>
                        <h1 className="text-gray-600 font-semibold"> Please Product TO carts </h1>
                    </div>
                )
            }


            <div className="p-5 w-full md:max-w-225 gap-4 grid grid-cols-1 md:grid-cols-2">
                {data?.carts?.map((item, key) => {
                    
                    return <ProductItem item={item} key={item.id} />
                })}

            </div>

            </div>

            <div className="mt-10" >

                <Link href={"/checkout?type=cart"}>
                    <button className="bg-blue-500 px-5 py-2 text-sm rounded-lg text-white">
                        CheckOut
                    </button>

                </Link>

            </div>

        
        </main>
    )
}

function ProductItem({ item }) {
    const { user } = useAuth();
    const { data } = useUser({ uid: user?.uid })
    const [isRemoving, setIsRemoving] = useState(false)
    const [isUpdating, setIsUpdating] = useState(false);
    const { data: product } = useProduct({ productid: item?.id })


    const handleRemove = async () => {

        if (!confirm("Are you Sure?")) return;
        setIsRemoving(true)

        try {

            const newList = data?.carts?.filter(
                (d) => d?.id != item?.id)
            await UpdateCarts({ list: newList, uid: user?.uid })


        } catch (error) {
            console.error("Carts Button Error:", error);
            alert(error?.message);
        } finally {
            setIsRemoving(false);
        }

    }

    const handleUpdate = async (quantity) => {
        setIsUpdating(true)
        try {
            // Remove from favorites
            const newList = data?.carts?.map(
                (d) => {
                    if (d?.id == item?.id) {
                        return {
                            ...d,
                            quantity: parseInt(quantity)
                        }
                    } else {
                        return d
                    }
                })
            await UpdateCarts({ list: newList, uid: user?.uid })
        } catch (error) {
            console.error("Carts Button Error:", error);
            alert(error?.message);
        } finally {
            setIsUpdating(false);
        }

    }

    return (
        <div className="flex gap-3 items-center border px-3 py-3 rounded-xl">
            <div className="h-14 w-14 p-1">
                <img className="w-full h-full object-cover rounded-lg" src={product?.featureImageURL || "/file.svg"} alt={product?.title || "Product"} />
            </div>
            <div className="flex flex-col gap-1 w-full ">
                <h1 className="text-sm">{product?.title}</h1>
                <h1 className="text-sm text-green-400">
                    ₹{product?.saleprice}{" "}
                    <span className="line-through text-gray-400">₹{product?.price}</span>
                </h1>

                <div className="flex text-xs items-center gap-2">
                    <Button onClick={() => { handleUpdate(item?.quantity - 1) }} isDisabled={isUpdating || item?.quantity <= 1} isIconOnly size="sm" className="h-5 w-6">
                        <Minus />
                    </Button>
                    <h2 className="font-bold text-sm">{item?.quantity}</h2>
                    <Button onClick={() => { handleUpdate(item?.quantity + 1) }} isDisabled={isRemoving} isIconOnly size="sm" className="h-5 w-6">
                        <Plus />
                    </Button>

                </div>

            </div>

            
            <div className="flex gap-3 items-center ">
                <Button onClick={handleRemove} isDisabled={isRemoving} isIconOnly className="bg-red-400" size="sm" >
                    <X size={13} />
                </Button>
            </div>

        </div >
    )

}