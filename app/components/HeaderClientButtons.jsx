
"use client";

import React from "react";
import Link from "next/link";
import { Heart, ShoppingCart } from "lucide-react";

import { useAuth } from "@/context/AuthContext";
import { useUser } from "../lib/firestore/user/read";

export default function HeaderClientButtons() {
  const { user, isLoading } = useAuth();

  const { data, isLoading: userLoading } = useUser({
    uid: user?.uid,
  });

  const favoritesCount = data?.favorites?.length ?? 0;
  const cartCount = data?.carts?.length ?? 0;

  const buttons = [
    {
      title: "Favorites",
      href: "/favorites",
      icon: Heart,
      count: favoritesCount,
      color: "text-red-500",
      badgeColor: "bg-red-500",
    },
    {
      title: "Shopping Cart",
      href: "/cart",
      icon: ShoppingCart,
      count: cartCount,
      color: "text-gray-800",
      badgeColor: "bg-green-600",
    },
  ];

  return (
    <div className="flex items-center gap-3 md:gap-5">
      {buttons.map((item) => {
        const Icon = item.icon;

        return (
          <Link
            key={item.title}
            href={item.href}
            title={`${item.title} (${item.count})`}
            aria-label={`${item.title}, ${item.count} items`}
            className="group"
          >
            <div className="relative flex h-11 w-11 items-center justify-center rounded-full transition hover:bg-gray-100">
              
              <Icon
                size={23}
                strokeWidth={1.9}
                className={`${item.color} transition-transform duration-200 group-hover:scale-110`}
              />

              {/* Count Badge */}
              {!isLoading && !userLoading && item.count > 0 && (
                <span
                  className={`absolute -right-1 -top-1 flex h-[21px] min-w-[21px] items-center justify-center rounded-full border-2 border-white px-1 text-[10px] font-bold leading-none text-white shadow-sm ${item.badgeColor}`}
                >
                  {item.count > 99 ? "99+" : item.count}
                </span>
              )}
            </div>
          </Link>
        );
      })}
    </div>
  );
}
