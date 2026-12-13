"use client";

import { useAdmins } from "@/app/lib/firestore/admins/read";
import { deleteAdmin } from "@/app/lib/firestore/admins/write";
import { Button } from "@heroui/react";
import { Edit2, Trash2 } from "lucide-react";
import { useRouter } from "next/navigation";
import { useState } from "react";

export default function AdminsListView() {
  const { data: admins, error, isLoading } = useAdmins();
  if (isLoading) return <div className="flex-1 bg-white p-5 rounded-xl">Loading admins...</div>;
  if (error) return <div className="flex-1 bg-white p-5 rounded-xl text-red-600">{error}</div>;
  return <div className="flex-1 bg-white p-5 rounded-xl overflow-x-auto"><h2 className="font-semibold">Admins</h2><table className="w-full text-left mt-4"><thead className="bg-gray-100"><tr><th className="p-2">Name</th><th className="p-2">Email</th><th className="p-2">Actions</th></tr></thead><tbody>{admins?.length ? admins.map((item,index)=><AdminRow key={index} item={item}/>) : <tr><td className="p-3" colSpan={3}>No admins found.</td></tr>}</tbody></table></div>;
}

function AdminRow({ item }) {
  const router = useRouter();
  const [deleting, setDeleting] = useState(false);
  async function remove() {
    if (!confirm(`Delete admin ${item.email}?`)) return;
    setDeleting(true);
    try { await deleteAdmin({ id: item.id }); }
    catch (error) { alert(error.message || "Unable to delete admin."); }
    finally { setDeleting(false); }
  }
  return <tr className="border-t"><td className="p-2">{item.name}</td><td className="p-2">{item.email}</td><td className="p-2 flex gap-2"><Button isIconOnly size="sm" onClick={()=>router.push(`/admin/admins?id=${item.id}`)}><Edit2 size={14}/></Button><Button isIconOnly size="sm" color="danger" isLoading={deleting} isDisabled={deleting} onClick={remove}><Trash2 size={14}/></Button></td></tr>;
}
