"use client";

import { useAuth } from "@/context/AuthContext";
import { Button } from "@heroui/react";
import { ShoppingBag } from "lucide-react";
import React, { useState } from "react";
import { useUser } from "../lib/firestore/user/read";
import { UpdateCarts } from "../lib/firestore/user/write";
import { useRouter } from "next/navigation";
import { ShoppingCartIcon } from "lucide-react";

export default function AddToCartButton({ productid, type }) {
  const { user } = useAuth();
  const { data } = useUser({ uid: user?.uid });

  const [isLoading, setIsLoading] = useState(false);
  const router = useRouter();
  const isAdded = data?.carts?.find((item) => item?.id === productid);


  const handleClick = async () => {
    setIsLoading(true);

    try {
      // User login check
      if (!user?.uid) {
        router.push("/login")
        throw new Error("Please login first");
      }

      // Remove from favorites
      if (isAdded) {
        const newList = data?.carts?.filter(
          (item) => item?.id !== productid
        );

        await UpdateCarts({
          list: newList,
          uid: user.uid,
        });
      }


      // Add to favorites
      else {
        await UpdateCarts({
          list: [...(data?.carts ?? []), { id: productid, quantity: 1 }],
          uid: user?.uid,
        });
      }
    } catch (error) {
      console.error("Carts Button Error:", error);
      alert(error?.message);
    } finally {
      setIsLoading(false);
    }
  };


  if (type == "large") {
    return (
      <Button isLoading={isLoading} isDisabled={isLoading} onClick={handleClick} className="w-40 border-blue-500 bg-white text-blue-500 md:text-sm text-xs" isIconOnly={false}>
        {!isAdded && <ShoppingBag className="text-xs" />}
        {isAdded && <ShoppingCartIcon className="text-xs" />}
        {!isAdded && "Add To Cart"}
        {isAdded && "Click To Remove "}
      </Button>
    )
  }


  return (
    <Button isLoading={isLoading} isDisabled={isLoading} onClick={handleClick} className={'bg-gray-100 rounded-sm border-blue-500 text-black items-center'} isIconOnly={true}>
      {!isAdded && <ShoppingBag className="text-xs" />}
      {isAdded && <ShoppingCartIcon className="text-xs" />}
    </Button>
  );
}