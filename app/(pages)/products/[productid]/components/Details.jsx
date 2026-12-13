import { getBrand } from "@/app/lib/firestore/brands/read_server";
import { getCategories } from "@/app/lib/firestore/categories/read_server";
import AddToCartButton from "@/app/components/AddToCartButton";
import FavoritesButton from "@/app/components/FavoritesButton";
import { AuthProvider } from "@/context/AuthContext";
import Link from "next/link";

export default function Details({ product }) {
  return (
    <div className="w-full flex flex-col gap-4">
      <div className="flex flex-wrap gap-2">
        <Category categoryid={product?.categoryId} />
        <Brand brandid={product?.brandId} />
      </div>

      <h1 className="font-semibold text-2xl md:text-4xl">{product?.title}</h1>
      <p className="text-gray-600">{product?.shortDescription}</p>
      <p className="text-green-600 font-bold text-2xl">₹{product?.saleprice || product?.price} {product?.price && product?.saleprice && Number(product.price) > Number(product.saleprice) && <span className="line-through text-gray-400 text-base ml-2">₹{product.price}</span>}</p>
      {product?.stock !== undefined && <p className="text-sm text-gray-500">{Number(product.stock) > 0 ? `${product.stock} in stock` : "Out of stock"}</p>}

      <AuthProvider>
        <div className="flex flex-wrap gap-3">
          <AddToCartButton productid={product?.id} type="large" />
          <FavoritesButton productid={product?.id} />
        </div>
      </AuthProvider>

    </div>)
}



async function Category({ categoryid }) {
  if (!categoryid) return null;

  const category = await getCategories({ id: categoryid });
  if (!category) return null;

  return <Link href={`/categories/${categoryid}`} className="text-xs font-bold border px-3 pt-2 bg-green-200 rounded-full">
    {category.name}
  </Link>;
}

async function Brand({ brandid }) {
  if (!brandid) return null;
  const brand = await getBrand({ id: brandid });

  if (!brand) return null;
  return <span className="flex items-center gap-2 text-xs font-semibold border px-3 py-1 rounded-full">
    {
      brand?.imageURL?.url &&
      <img className="h-6 w-12 object-contain" src={brand.imageURL?.url} alt="" />
    }
  </span>;
}
