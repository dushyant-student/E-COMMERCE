"use client"

import { getCollection } from "@/app/lib/firestore/collections/read_server";
import { createNewCollection, updateCollection } from "@/app/lib/firestore/collections/write";
import { useProduct, useProducts } from "@/app/lib/firestore/products/read";
import { useAuth } from "@/context/AuthContext";
import { Button } from "@heroui/react";
import { X } from "lucide-react";
import { useRouter, useSearchParams } from "next/navigation";
import { useEffect, useState } from "react";
import toast from "react-hot-toast";

export default function Form(){
    const { user } = useAuth();
    const [data, setData] = useState(null);
   
    const [image, setImage] = useState(null);
    const [isLoading, setIsLoading] = useState(false);
    const {data: products} = useProducts({ userId:user?.uid })
    const router = useRouter();

    const searchParams = useSearchParams();
    const id = searchParams.get("id");

    const fetchData = async()=>{
        try {
            const res = await getCollection({id:id}) 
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
            await createNewCollection({ data: data , image: image ,userId:user?.uid });
            toast.success("collections created successfully"); 
            setData(null);
            setImage(null);
            console.log("collections created successfully");
        }catch(error){
            console.error(error);
            alert(error.message);
            console.log("Failed to create collections", error);
            toast.error(error.message || "Failed to create collections");

        }finally{

            setIsLoading(false);
        }
    }


    const handleUpdate = async() => {
        
        setIsLoading(true);
        try{
            await updateCollection({ data: data , image: image });
            // toast.success("collections updated successfully"); 
            setData(null);
            setImage(null);
            console.log("collections updated successfully");
            router.push("/admin/collections");
        }catch(error){
            console.error(error);
            alert(error.message);
            console.log("Failed to update collections", error);
            // toast.error(error.message || "Failed to update collections");

        }
        setIsLoading(false);
    }

   
    return (
        <div className="bg-white rounded-xl p-5 md: w-100">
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
                                src={image ? URL.createObjectURL(image) : (data?.imageURL.url || data?.image)}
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
                        placeholder="image" 
                        className="w-full 
                        border-2 border-gray-300 
                        rounded-md p-2 mb-4"/>
                </div>

                <div className="flex flex-col gap-1 ">
                    <label htmlFor="collection-title" className="block text-sm font-medium text-gray-700 mb-1">
                        Title <span  className="text-red">*</span>
                    </label>
                    <input
                        value = {data?.title ?? ""}
                        id ="collection-title" 
                        name ="collection-title"
                        type="text" 
                        placeholder="title" 
                        onChange={(e)=>{
                            handleData("title" , e.target.value);
                        }   }   
                        className="w-full 
                        border-2 border-gray-300 
                        rounded-md p-2 mb-4"/>
                </div>

                <div className="flex flex-col gap-1 ">
                    <label htmlFor="collection-sub-title" className="block text-sm font-medium text-gray-700 mb-1">
                    Sub title  <span  className="text-red">*</span>
                    </label>
                    <input
                       
                        onChange={(e)=>{
                            handleData("subTitle" , e.target.value);        
                        }}
                    value = {data?.subTitle ?? ""}
                    id ="collection-sub-title" 
                    name ="collection-sub-title"
                    type="text" 
                    className="w-full 
                    border-2 border-gray-300 
                    rounded-md p-2 mb-4"/>
                </div>
                <div className="flex flex-wrap gap-3 ">
                    {data?.products?.map((product)=>{
                        return <ProductCard 
                        productid ={product}  
                        key={product} 
                        setData={setData}/>
                    })}
                </div>

                 <div className="flex flex-col gap-1 ">
                    <label 
                    htmlFor="collection-sub-title"
                    className="block text-sm font-medium text-gray-700 mb-1">
                        Select product  <span  className="text-red">*</span>
                    </label>
                <select
                  
                    onChange={(e)=>{
                        setData((prevData)=>{
                            let list = [...(prevData?.products ?? [])];
                            list.push(e.target.value);
                            return {
                                ...prevData,
                                products : list ,
                            }
                        }        
                    )
                }
            }

                    id ="collection-products" 
                    name ="collection-products"
                    type="text" 
                    placeholder="slug" 
                    className="w-full 
                    border-2 border-gray-300 
                    rounded-md p-2 mb-4">
                        <option value="">Select a product</option>
                        {products?.map((product) => (
                            <option key={product.id} value={product.id}>
                                {product.title}
                            </option>
                        ))}
                    </select>
                </div>

                <Button isLoading={isLoading} isDisabled={isLoading} type="submit" >
                    {id ? "Update" : "Create"}
                </Button>
            </form>
        </div>
    )
}


function ProductCard({productid ,setData}){
    const {data : product} = useProduct({productid:productid})
    return <div className="flex gap-3 bg-blue-500 text-white px-4 py-1 rounded-full text-sm">
        <h2>
            {product?.title}
        </h2>
        <button onClick={(e)=>{
            e.preventDefault( )
            setData((prevData)=>{
                let list =[...prevData?.products];
                list = list?.filter((item)=> item != productid)
                return {
                    ...prevData,
                    products:list
                }
            })
        }}>
            <X size={12}/>
        </button>
        </div>
}