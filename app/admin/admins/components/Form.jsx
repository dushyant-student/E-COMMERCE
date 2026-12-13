"use client"

import { getAdmin } from "@/app/lib/firestore/admins/read_server";
import { createNewAdmin, updateAdmin } from "@/app/lib/firestore/admins/write";
import { Button } from "@heroui/react";
import { useRouter, useSearchParams } from "next/navigation";
import { use, useEffect, useState } from "react";

export default function Form(){
    const [data, setData] = useState(null);
    const [image, setImage] = useState(null);
    const [isLoading, setIsLoading] = useState(false);
    const router = useRouter();

    const searchParams = useSearchParams();
    const id = searchParams.get("id");

    const fetchData = async()=>{
        try {
            const res = await getAdmin({id:id}) 
            if (!res) {
                console.log("No admin found with id:", id);  
            } else {
                console.log("Admin data fetched:", res);
                setData(res);   
            }
        } catch (error) {
            console.error("Error fetching admin:", error);
        }
    };

    useEffect(()=>{
        if (id)
            fetchData();
    }, [id]);


    const handleData = (key, value) => {
        setData((preData)=>{
            return {
            ...(preData ?? {}),
            [key]: value,
        
        }});
    }

    const handleCreate = async() => {
        setIsLoading(true);
        try{
            await createNewAdmin({ data: data , image: image });
            // toast.success("Admin created successfully"); 
            setData(null);
            setImage(null);
            console.log("Admin  created successfully");
        }catch(error){
            console.error(error);
            alert(error.message);
            console.log("Failed to create admin", error);
            // toast.error(error.message || "Failed to create admin");

        }
        setIsLoading(false);
    }


    const handleUpdate = async() => {
        
        setIsLoading(true);
        try{
            await updateAdmin({ data: data , image: image });
            // toast.success("Admin updated successfully"); 
            setData(null);
            setImage(null);
            console.log("Admin updated successfully");
            router.push("/admin/admins");
        }catch(error){
            console.error(error);
            alert(error.message);
            console.log("Failed to update admin", error);
            // toast.error(error.message || "Failed to update admin");

        }
        setIsLoading(false);
    }


    return (
        <div className="bg-white rounded-xl p-5 md: w-[400px]">
            <h1 className="font-semibold">
                {id ?
                "Update Admin" :
                 "Create Admin"}
            </h1>
            <form onSubmit={(e)=>{ e.preventDefault();
                if (id) {
                    handleUpdate();
                } else {
                    handleCreate();
                }
               }   
            } 
            className="flex flex-col gap-3">
                <div className="flex flex-col gap-1 ">
                    <label htmlFor="brand-name" className="block text-sm font-medium text-gray-700 mb-1">
                        Image <span  className="color-red">*</span> {" "}
                    </label>
                            {(image || data?.imageURL) && (
                                <img 
                                src={image ? URL.createObjectURL(image) : data?.imageURL}
                                alt="Preview"
                                className="w-full h-auto max-h-48 object-contain mb-2"
                                />
                            )}
                    <input  onChange={(e)=>{
                        if(e.target.files.length > 0){
                            setImage(e.target.files[0]);
                        }}} 
                        id ="brand-image" 
                        name ="brand-image"
                        type="file"
                        accept="image/*"
                        placeholder="image" 
                        className="w-full 
                        border-2 border-gray-300 
                        rounded-md p-2 mb-4"/>
                </div>

                <div className="flex flex-col gap-1 ">
                    <label htmlFor="brand-name" className="block text-sm font-medium text-gray-700 mb-1">
                        Name <span  className="text-red">*</span>
                    </label>
                    <input
                        value = {data?.name ?? ""}
                        id ="brand-name" 
                        name ="brand-name"
                        type="text" 
                        placeholder="name" 
                        onChange={(e)=>{
                            handleData("name" , e.target.value);
                        }   }   
                        className="w-full 
                        border-2 border-gray-300 
                        rounded-md p-2 mb-4"/>
                </div>
                <div className="flex flex-col gap-1 ">
                    <label htmlFor="brand-name" className="block text-sm font-medium text-gray-700 mb-1">
                        Email <span  className="text-red">*</span>
                    </label>
                    <input
                        value = {data?.email ?? ""}
                        id ="brand-email" 
                        name ="brand-email"
                        type="text" 
                        placeholder="email" 
                        onChange={(e)=>{
                            handleData("email" , e.target.value);
                        }   }   
                        className="w-full 
                        border-2 border-gray-300 
                        rounded-md p-2 mb-4"/>
                </div>

                <Button isLoading={isLoading} isDisabled={isLoading} type="submit" >
                    {id ? "Update" : "Create"}
                </Button>
            </form>
        </div>
    )
}