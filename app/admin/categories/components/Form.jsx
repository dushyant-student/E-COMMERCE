"use client"

import { getCategories } from "@/app/lib/firestore/categories/read_server";
import {  createNewCategory, updateCategory } from "@/app/lib/firestore/categories/write";
import { useAuth } from "@/context/AuthContext";
import { Button } from "@heroui/react";
import { useRouter, useSearchParams } from "next/navigation";
import { useEffect, useState } from "react";

export default function Form(){
    const [data, setData] = useState(null);
    const [image, setImage] = useState(null);
    const [isLoading, setIsLoading] = useState(false);
    const router = useRouter();
    const { user } = useAuth();
    
    console.log(user,"user.....")
    const searchParams = useSearchParams();
    const id = searchParams.get("id");

    const fetchData = async()=>{
        try {
            const res = await getCategories({id:id}) 
            if (!res) {
                console.log("No category found with id:", id);  
            } else {
                console.log("Category data fetched:", res);
                setData(res);   
            }
        } catch (error) {
            console.error("Error fetching category:", error);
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
            await createNewCategory({ data: data , image: image ,userId:user?.uid });
            // toast.success("Category created successfully"); 
            setData(null);
            setImage(null);
            console.log("Category created successfully");
        }catch(error){
            console.error(error);
            alert(error.message);
            console.log("Failed to create category", error);
            // toast.error(error.message || "Failed to create category");

        }
        setIsLoading(false);
    }


    const handleUpdate = async() => {
        
        setIsLoading(true);
        try{
            await updateCategory({ data: data , image: image });
            // toast.success("Category updated successfully"); 
            setData(null);
            setImage(null);
            console.log("Category updated successfully");
            router.push("/admin/categories");
        }catch(error){
            console.error(error);
            alert(error.message);
            console.log("Failed to create category", error);
            // toast.error(error.message || "Failed to create category");

        }
        setIsLoading(false);
    }


    return (
        <div className="bg-white rounded-xl p-5 md: w-[400px]">
            <h1 className="font-semibold">
                {id ?
                "Update category" :
                 "Create category"}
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
                    <label htmlFor="category-name" className="block text-sm font-medium text-gray-700 mb-1">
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
                        id ="category-image" 
                        name ="category-image"
                        type="file"
                        accept="image/*"
                        required={!id}
                        placeholder="image" 
                        className="w-full 
                        border-2 border-gray-300 
                        rounded-md p-2 mb-4"/>
                </div>

                <div className="flex flex-col gap-1 ">
                    <label htmlFor="category-name" className="block text-sm font-medium text-gray-700 mb-1">
                        Name <span  className="text-red">*</span>
                    </label>
                    <input
                        value = {data?.name ?? ""}
                        id ="category-name" 
                        name ="category-name"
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
                    <label htmlFor="category-slug" className="block text-sm font-medium text-gray-700 mb-1">
                        Slug  <span  className="text-red">*</span>
                    </label>
                <input
                    value = {data?.slug ?? ""}
                    onChange={(e)=>{
                        handleData("slug" , e.target.value);        
                    }}

                    id ="category-slug" 
                    name ="category-slug"
                    type="text" 
                    placeholder="slug" 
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