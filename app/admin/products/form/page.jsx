'use client'

import { useEffect, useState } from "react"
import BasicDetails from "./components/BasicsDetails"
import Images from "./components/Images"
import { Button } from "@heroui/react"
import { createNewProduct, updateProduct } from "@/app/lib/firestore/products/write"
import { useSearchParams } from "next/navigation"
import { getProduct } from "@/app/lib/firestore/products/read_server"
import { useAuth } from "@/context/AuthContext"
import toast from "react-hot-toast"

export default function page() {
    const {user} = useAuth();
    const [data, setData] = useState(null)
    const [featureImage, setFeatureImage] = useState()
    const [imageList, setImageList] = useState([])
    const [isLoading, setIsLoading] = useState()

    
    const searchParams = useSearchParams();
        const id = searchParams.get("id");
    
        const fetchData = async()=>{
            try {
                const res = await getProduct({id:id}) 
                if (!res) {
                    console.log("No products found with id:", id);  
                } else {
                  
                    setData(res);   
                }
            } catch (error) {
                console.error("Error fetching products:", error);
            }
        };
    
        useEffect(()=>{
            if (id)
                fetchData();
        }, [id]);
 


    const handleData = (key, value) => {
        setData((prevData) => {
            return {
                ...(prevData ?? {}),
                [key]: value,
            }
        })
    }
    const handleSubmit = async () => {
        setIsLoading(true)
        try {
            if (id) {
                const res = await updateProduct({ data: { ...data, id }, featureImage, imageList });
                
            } else {
                await createNewProduct({ data, featureImage, imageList ,user });
            }
            setData(null)
            setFeatureImage(null)
            setImageList([])
            toast.success(id ? "Product updated successfully." : "Product created successfully.")
        } catch (error) {
            console.log(error?.message)
            alert(error?.message || "Unable to save product.")
        }
        setIsLoading(false)
    }
    return (
        <form onSubmit={(e) => {
            e.preventDefault();
            handleSubmit()
        }} className=" flex flex-col gap-4 p-5">
            <div className="flex justify-between w-full items-center">
                <h1 className="text-xl font-semibold" >{id ? "Update product" : "Create new product"}</h1>
                <Button isLoading={isLoading} isDisabled={isLoading} type="submit">{id ? "Update" : "Create"}</Button>
            </div>
            <div className="flex flex-col md:flex-row gap-5 ">
                <BasicDetails data={data} handleData={handleData} />
                <Images data={data}
                    handleData={handleData}
                    featureImage={featureImage}
                    setFeatureImage={setFeatureImage}
                    imageList={imageList}
                    setImageList={setImageList} />
            </div>
        </form>
    )
}
