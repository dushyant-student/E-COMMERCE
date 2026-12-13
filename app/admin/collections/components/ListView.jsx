'use client';


import { useCollections } from "@/app/lib/firestore/collections/read";
import { deleteCollection } from "@/app/lib/firestore/collections/write";
import { useAuth } from "@/context/AuthContext";
import { Button } from "@heroui/react";
import { Edit2, Trash2 } from "lucide-react";
import { useRouter } from "next/navigation";
import { useState } from "react";

export default function ListView() {

    const { user } = useAuth();
    const {data: collections, error, isLoading } = useCollections({userId: user?.uid});
   

    if (isLoading) {
        return (
            <div>
                <h2>Loading...</h2>
            </div>
        );
    }
    if (error) {
        return <div>Error: {error.message}</div>;
    }


    return (
        <div className="flex-1 bg-white p-5 rounded-xl">
        <h1>Collections List View</h1>
            <table className="w-full text-left border-collapse mt-5">
                <thead className="bg-gray-100">
                    <tr className="border-b">
                        <th className="p-2">SN</th>
                        <th className="p-2">Image</th>
                        <th className="p-2">Title </th>
                        <th className="p-2">Products</th>
                        <th className="p-2">Action</th>
                    </tr>
                </thead>

                <tbody>
                    {collections?.length > 0 ? (
                        collections.map((item, index) => (
                            <Row key={item?.id} item={item} index={index} />

                        ))

                    ) : (

                        <tr>
                            <td colSpan="4">No collections found</td>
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
            await deleteCollection({ id: item?.id });
            // toast.success("Collection deleted successfully")

        } catch (error) {
            console.error("Error deleting collection:", error);
        }
        setIsDeleting(false);
    }
const  handleUpdate = () => {
    router.push(`/admin/collections?id=${item?.id}`)
}
            return (
                <tr key={item?.id}>
                    <td>{index + 1}</td>
                    <td>
                    <img src={item?.imageURL.url || item?.image.url || "/file.svg"} alt={item?.title || "Collection"} className="w-12 h-12 object-cover rounded" />
                    </td>
                    <td>{item?.title}</td>
                    <td>{item?.products?.length}</td>

                    <td className=" flex py-3 gap-6" >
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

