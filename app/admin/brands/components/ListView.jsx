'use client';

import { useBrands } from "@/app/lib/firestore/brands/read";
import { deleteBrand } from "@/app/lib/firestore/brands/write";
import { useAuth } from "@/context/AuthContext";
import { Button } from "@heroui/react";
import { Edit2, Trash2 } from "lucide-react";
import { useRouter } from "next/navigation";
import { useState } from "react";

export default function BrandsListView() {
  const {user} = useAuth();
  const { data: brands, error, isLoading } = useBrands({userId:user?.uid});


  if (isLoading) return <div className="flex-1 bg-white p-5 rounded-xl">Loading brands...</div>;
  if (error) return <div className="flex-1 bg-white p-5 rounded-xl text-red-600">{error}</div>;


  return <div className="flex-1 bg-white p-5 rounded-xl overflow-x-auto">
    <h2 className="font-semibold">Brands</h2>
    <table className="w-full text-left mt-4">
      <thead className="bg-gray-100">
        <tr>
          <th className="p-2">Image</th>
          <th className="p-2">Name</th>
          <th className="p-2">Actions</th>
        </tr>
      </thead>
      <tbody>
        {brands?.length ? brands.map((item) =>
          <BrandRow key={item.id} item={item} />) : <tr><td className="p-3" colSpan={3}>No brands found.</td></tr>}
      </tbody>
    </table>
  </div>;
}



function BrandRow({ item }) {
  const router = useRouter(); const [deleting, setDeleting] = useState(false);
  async function remove() { if (!confirm(`Delete ${item.name}?`)) return; setDeleting(true); try { await deleteBrand({ id: item.id }); } catch (error) { alert(error.message || "Unable to delete brand."); } finally { setDeleting(false); } }
  return <tr className="border-t">
    <td className="p-2">
      <img src={item.imageURL?.url || "/file.svg"} alt={item.name} className="w-12 h-12 object-contain" />
    </td><td className="p-2">{item.name}</td><td className="flex gap-14 ">
      <Button isIconOnly size="sm" onClick={() => router.push(`/admin/brands?id=${item.id}`)}>
        <Edit2 size={14} />
      </Button>
      <Button isIconOnly size="sm" color="danger" isLoading={deleting} onClick={remove}>
        <Trash2 size={14} />
      </Button>
    </td>
  </tr>;
}
