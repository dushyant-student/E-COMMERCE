"use client";

import { useMemo } from "react";
import { useSearchParams } from "next/navigation";
import { CircularProgress } from "@mui/material";
import { useAuth } from "@/context/AuthContext";
import { useUser } from "@/app/lib/firestore/user/read";
import { useProductsByIds } from "@/app/lib/firestore/products/read";
import Checkout from "./components/checkout";



export default function CheckoutPage() {
  const { user } = useAuth();
  const { data: userData, isLoading: userLoading } = useUser({ uid: user?.uid });
  const params = useSearchParams();
  const type = params.get("type");
  const productId = params.get("productId");
  const productIds = useMemo(() => type === "buynow" ? (productId ? [productId] : []) : (userData?.carts || []).map((item) => item.id).filter(Boolean), [type, productId, userData?.carts]);
  const { data: products, error, isLoading } = useProductsByIds({ idsList: productIds });

  if (userLoading || isLoading) return <div className="p-12 flex justify-center items-center">
    <CircularProgress />
  </div>;

  if (error) return <p className="p-8 text-red-600">{error}</p>;

  if (!productIds.length || !products?.length) return <div className="p-12 text-center">
    <h1 className="text-xl font-semibold">No products to checkout</h1>
    <p className="text-gray-500 mt-2">Add products to your cart first.</p>
  </div>;


  const productList = type === "buynow"
    ? [{ id: productId, quantity: 1, product: products[0] }]
    : (userData?.carts || []).map((item) => ({ ...item, product: products.find((product) => product.id === item.id) })).filter((item) => item.product);

  return <main className="p-5 md:p-8 max-w-6xl mx-auto"><Checkout productList={productList} /></main>;
}
