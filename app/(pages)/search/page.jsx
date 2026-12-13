
"use client";

import { useMemo, useState } from "react";
import { useProducts } from "@/app/lib/firestore/products/read";
import { ProductCart } from "@/app/components/Products";
import { useAuth } from "@/context/AuthContext";


export default function SearchPage() {
  const { user, isLoading: authLoading } = useAuth();
  const [term, setTerm] = useState("");

  const {
    data: products,
    isLoading,
    error,
  } = useProducts({
    userId: user?.uid,
    enabled: !!user?.uid,
  });

  const results = useMemo(() => {
    const searchTerm = term.trim().toLowerCase();

    if (!searchTerm) return products || [];

    return (products || []).filter((item) =>
      `${item.title || ""} ${item.shortDescription || ""} ${
        item.description || ""
      }`
        .toLowerCase()
        .includes(searchTerm)
    );
  }, [products, term]);

  if (authLoading) {
    return <p className="p-5">Checking user...</p>;
  }

  if (!user?.uid) {
    return (
      <main className="max-w-6xl mx-auto p-5">
        <h1 className="text-2xl font-bold">Search products</h1>
        <p className="text-gray-500 mt-4">
          Please login to view products.
        </p>
      </main>
    );
  }

  return (
    <main className="max-w-6xl mx-auto p-5 md:py-10 flex flex-col gap-6">

      <h1 className="text-3xl font-bold">Search products</h1>

      <input
        autoFocus
        type="search"
        value={term}
        onChange={(e) => setTerm(e.target.value)}
        placeholder="Search by product name..."
        className="border rounded-xl p-4 w-full outline-none focus:ring-2 focus:ring-black"
      />

      {isLoading ? (
        <p>Loading products...</p>
      ) : error ? (
        <p className="text-red-600">
          {error.message || error}
        </p>
      ) : !results.length ? (
        <p className="text-gray-500">
          No products found.
        </p>
      ) : (
        <>
          <p className="text-sm text-gray-500">
            {results.length} products found
          </p>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
            {results.map((item) => (
              <ProductCart
                key={item.id}
                product={item}
              />
            ))}
          </div>
        </>
      )}
    </main>
  );
}
