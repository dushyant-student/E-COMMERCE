"use client"

import { getBrand  } from "@/app/lib/firestore/brands/read_server";
import { createNewBrand, updateBrand } from "@/app/lib/firestore/brands/write";
import { useAuth } from "@/context/AuthContext";
import { Button } from "@heroui/react";
import { useRouter, useSearchParams } from "next/navigation";
import { useEffect, useState } from "react";

export default function Form(){
    const { user }= useAuth() ;
    const [data, setData] = useState(null);
    const [image, setImage] = useState(null);
    const [isLoading, setIsLoading] = useState(false);
    const router = useRouter();

    const searchParams = useSearchParams();
    const id = searchParams.get("id");

    const fetchData = async()=>{
        try {
            const res = await getBrand({id:id}) 
            if (!res) {
                console.log("No brand found with id:", id);  
            } else {
                console.log("Brand data fetched:", res);
                setData(res);   
            }
        } catch (error) {
            console.error("Error fetching brand:", error);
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
            await createNewBrand({ data: data , image: image ,userId:user?.uid });
            // toast.success("Brand created successfully"); 
            setData(null);
            setImage(null);
            console.log("Brand  created successfully");
        }catch(error){
            console.error(error);
            alert(error.message);
            console.log("Failed to create brand", error);
            // toast.error(error.message || "Failed to create brand");

        }
        setIsLoading(false);
    }


    const handleUpdate = async() => {
        
        setIsLoading(true);
        try{
            await updateBrand({ data: data , image: image });
            // toast.success("Brand updated successfully"); 
            setData(null);
            setImage(null);
            console.log("Brand updated successfully");
            router.push("/admin/brands");
        }catch(error){
            console.error(error);
            alert(error.message);
            console.log("Failed to update brand", error);
            // toast.error(error.message || "Failed to update brand");

        }
        setIsLoading(false);
    }


    return (
        <div className="bg-white rounded-xl p-5 md: w-400px">
            <h1 className="font-semibold">
                {id ?
                "Update Brand" :
                 "Create Brand"}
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
                            {(image || data?.imageURL || data?.image) && (
                                <img 
                                src={image ? URL.createObjectURL(image) : (data?.imageURL || data?.image)}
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
                        required={!id}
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

                <Button isLoading={isLoading} isDisabled={isLoading} type="submit" >
                    {id ? "Update" : "Create"}
                </Button>
            </form>
        </div>
    )
}