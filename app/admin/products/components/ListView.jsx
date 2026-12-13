'use client';

import { useProducts } from "@/app/lib/firestore/products/read";
import { deleteProducts } from "@/app/lib/firestore/products/write";
import { useAuth } from "@/context/AuthContext";
import { Button } from "@heroui/react";
import { Edit2, Trash2 } from "lucide-react";
import { useRouter } from "next/navigation";
import { useState } from "react";

export default function ListView() {
    const { user } = useAuth();
    
    const { data: products, error, isLoading } = useProducts({userId:user?.uid});
   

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
        <div className="flex-1 bg-white  rounded-xl">
        <h1>Products...</h1>
            <table className="w-full text-left border-collapse mb-5">
                <thead className="bg-gray-100">
                    <tr className="border-b">
                        <th className="p-2">SN</th>
                        <th className="p-2">Title</th>
                        <th className="p-2">Price</th>
                        <th className="p-2">Stocks</th>
                        <th className="p-2">Orders</th>
                        <th className="p-2">Status</th>
                        <th className="p-2">Image</th>
                        <th className="p-2">Action</th>
                    </tr>
                </thead>

                <tbody >
                    {products?.length > 0 ? (
                        products.map((item, index) => (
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
            // delete logic here
            await deleteProducts({ id: item?.id });
            toast.success("Product deleted successfully")

        } catch (error) {
            console.error("Error deleting Product:", error);
        }
        setIsDeleting(false);
    }
const  handleUpdate = () => {
    router.push(`/admin/products/form?id=${item?.id}`)
}
            return (
                <tr key={item?.id} >
                    <td className="whitespace-nowrap ">{index + 1}</td>
                    <td className="whitespace-nowrap">{item?.title} {item?.isFeatured && <span className="bg-blue-100 text-blue-800 px-2 py-1 rounded-full text-xs">Featured </span>}</td>
                    <td>{item?.price}</td>
                    <td>{item?.stock}</td>
                    <td>{item?.orders?? 0 }</td> 
                    <td>
                        <div className="flex">
                            {item?.stock-(item?.orders ?? 0)> 0 && 
                            <div className="px-1 text-green-500 bg-green-100 rounded-md">
                            Avilable
                            </div>
                             }
                            {item?.stock-(item?.orders ?? 0)<= 0 &&  <div className="px-1 text-red-500 bg-red-100 rounded-md">Out of Stock</div> }

                        </div>
                    </td>
                    <td>
                    <img src={item?.featureImageURL} alt={item?.name} className="w-12 h-10 object-cover rounded" />
                    </td>

                    <td className="px-4 flex gap-5" >
                        <Button onClick={handleUpdate} isDisabled={isDeleting} isIconOnly className="bg-blue-500 text-white px-4 py-1 rounded mr-2">
                            <Edit2 size={12} />
                        </Button>

                        <Button onClick={handleDelete} isLoading={isDeleting} isDisabled={isDeleting} isIconOnly className="bg-red-500 text-white px-2 py-1 rounded">
                            <Trash2 size={12} />
                        </Button>
                    </td>
                </tr>
            );
}   

