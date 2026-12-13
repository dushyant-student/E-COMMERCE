"use client";

import { useAuth } from "@/context/AuthContext";
import { Button } from "@heroui/react";
import { Heart } from "lucide-react";
import React, { useState } from "react";
import { useUser } from "../lib/firestore/user/read";
import { UpdateFavorites } from "../lib/firestore/user/write";
import { useRouter } from "next/navigation";

export default function FavoritesButton({ productid }) {
  const { user } = useAuth();
  const { data } = useUser({uid: user?.uid,});
  const [isLoading, setIsLoading] = useState(false);
  const router = useRouter();

  const handleClick = async () => {
    setIsLoading(true);

    try {
      // User login check
      if (!user?.uid) {
        router.push("/login")
        throw new Error("Please login first");
      }

      // Remove from favorites
      if (data?.favorites?.includes(productid)) {
        const newList = data.favorites.filter(
          (item) => item !== productid
        );

        await UpdateFavorites({
          list: newList,
          uid: user.uid,
        });
      }
      // Add to favorites
      else {
        await UpdateFavorites({
          list: [...(data?.favorites ?? []), productid],
          uid: user.uid,
        });
      }
    } catch (error) {
      console.error("Favorites Button Error:", error);
      alert(error?.message);
    } finally {
      setIsLoading(false);
    }
  };
  const isLiked = data?.favorites?.includes(productid);

  return (
    <Button
      isLoading={isLoading}
      isDisabled={isLoading}
      onClick={handleClick}
      variant = {isLiked ? "solid" : "light"}
      isIconOnly={true}
      size="sm"
    >
      <Heart size={13} fill={isLiked ? "red" : "white"}  />
    </Button>
  );
}