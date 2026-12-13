'use client';

import { useCategories } from "@/app/lib/firestore/categories/read";
import { deleteCategory } from "@/app/lib/firestore/categories/write";
import { useAuth } from "@/context/AuthContext";
import { Button } from "@heroui/react";
import { Edit2, Trash2 } from "lucide-react";
import { useRouter } from "next/navigation";
import { useState } from "react";

export default function ListView() {
    const { user } = useAuth();
    
    const { data: categories, error, isLoading } = useCategories({userId:user?.uid});
    
   
    if (isLoading) {
        return (
            <div>
                <h2>Loading...</h2>
            </div>
        );
    }
    if (error) {
        return <div>Error: {error}</div>;
    }


    return (
        <div className="flex-1 bg-white p-5 rounded-xl">
        <h1>Categories List View</h1>
            <table className="w-full text-left border-collapse mt-5">
                <thead className="bg-gray-100">
                    <tr className="border-b">
                        <th className="p-2">SN</th>
                        <th className="p-2">Name</th>
                        <th className="p-2">Slug</th>
                        <th className="p-2">Action</th>
                    </tr>
                </thead>

                <tbody>
                    {categories?.length > 0 ? (
                        categories.map((item, index) => (
                            <Row key={item?.id} item={item} index={index} />

                        ))

                    ) : (

                        <tr>
                            <td colSpan="4">No categories found</td>
                        </tr>

                    )}
                </tbody>

            </table>

        </div>
    );
}

function Row({ item, index }) {
    const [isDeleting, setIsDeleting] = useState(false);
    const router = useRouter();

    const handleDelete = async () => {
        try {
            setIsDeleting(true);

        
            await deleteCategory({ id: item?.id });
            toast.success("Category deleted successfully")

        } catch (error) {
            console.error("Error deleting category:", error);
        }
        setIsDeleting(false);
    }

const  handleUpdate = () => {
        router.push(`/admin/categories?id=${item?.id}`)
        }
            return (
                <tr key={item?.id}>
                    <td>{index + 1}</td>
                    <td>{item?.name}</td>
                    <td>{item?.slug}</td>
                    {/* <td>
                                <img src={item?.imageURL} alt={item?.name} className="w-16 h-16 object-cover rounded" />
                            </td> */}

                    <td className="flex gap-10 py-2" >
                        <Button onClick={handleUpdate} isDisabled={isDeleting} isIconOnly className="bg-blue-500 text-white px-2 py-1 rounded mr-2">
                            <Edit2 size={12} />
                        </Button>

                        <Button onClick={handleDelete} isLoading={isDeleting} isDisabled={isDeleting} isIconOnly className="bg-red-500 text-white px-2 py-1 rounded">
                            <Trash2 size={12} />
                        </Button>
                    </td>
                </tr>
            );
}   

