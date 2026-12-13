"use client"

import { useBrands } from "@/app/lib/firestore/brands/read";
import { useCategories } from "@/app/lib/firestore/categories/read";
import { useAuth } from "@/context/AuthContext";

export default function BasicDetails( {data , handleData}) {
    const { user } = useAuth();
    const {data : brands} = useBrands({userId:user?.uid});
    const {data : categories} = useCategories({userId: user?.uid})


    return (
        <section className="flex-1 flex flex-col gap-3 bg-white rounded-xl p-4 border">
            <h1 className="font-semibold">Basics Details</h1>
            <div className="flex flex-col gap-1">
                <label
                    className="text-gray-500 text-xs"
                    htmlFor="product-title"
                >
                    Product Name <span className="text-red-500">*</span>
                </label>

                <input
                    type="text"
                    placeholder="Enter title"
                    id="product-title"
                    name="product-title"
                    value = {data?.title?? ""}
                    onChange={(e)=>{
                        handleData("title" , e.target.value)
                    }}
                    className="border px-4 py-2 rounded-lg w-full outline-none"
                    required
                />
            </div>

            <div className="flex flex-col gap-1">
                <label
                    className="text-gray-500 text-xs"
                    htmlFor="product-title"
                >
                    short description <span className="text-red-500">*</span>
                </label>

                <input
                    type="text"
                    placeholder="Enter short Description"
                    id="product-short-description"
                    name="product-short-description"
                    required
                    value = {data?.shortDescription?? ""}
                    onChange={(e)=>{
                        handleData("shortDescription" , e.target.value)
                    }}
                    className="border px-4 py-2 rounded-lg w-full outline-none"
                />
            </div>

            <div className="flex flex-col gap-1">
                <label
                    className="text-gray-500 text-xs"
                    htmlFor="product-brand"
                >
                    Brand <span className="text-red-500">*</span>
                </label>

                <select
                    type="text"
                    id="product-brand"
                    name="producbrand"
                    value = {data?.brandId?? ""}
                    onChange={(e)=>{
                        handleData("brandId" , e.target.value)
                    }}
                    className="border px-4 py-2 rounded-lg w-full outline-none"
                    required
                >
                    <option value=""> Select Brand</option>
                    {brands?.map((item)=>{
                        return (
                            <option value={item.id} key={item?.id}>
                                {item?.name}
                            </option>
                        )
                    })}
                </select>
            </div>

            <div className="flex flex-col gap-1">
                <label
                    className="text-gray-500 text-xs"
                    htmlFor="product-brand"
                >
                    Categorie <span className="text-red-500">*</span>
                </label>

                <select
                    type="text"
                    id="product-category"
                    name="product-category"
                    value = {data?.categoryId?? ""}
                    onChange={(e)=>{
                        handleData("categoryId" , e.target.value)
                    }}
                    className="border px-4 py-2 rounded-lg w-full outline-none"
                    required
                >
                    <option value=""> Select ategory</option>
                    {categories?.map((item)=>{
                        return (
                            <option value={item.id} key={item?.id}>
                                {item?.name}
                            </option>
                        )
                    })}
                </select>
            </div>

             <div className="flex flex-col gap-1">
                <label
                    className="text-gray-500 text-xs"
                    htmlFor="product-stock"
                >
                    Stock <span className="text-red-500">*</span>
                </label>

                <input
                    type="number"
                    placeholder="Enter Stock"
                    id="product-stock"
                    name="product-stock"
                    required
                    value = {data?.stock?? ""}
                    onChange={(e)=>{
                        handleData("stock" , e.target.valueAsNumber)
                    }}
                    className="border px-4 py-2 rounded-lg w-full outline-none"
                />
            </div>

             <div className="flex flex-col gap-1">
                <label
                    className="text-gray-500 text-xs"
                    htmlFor="product-title"
                >
                    price <span className="text-red-500">*</span>
                </label>

                <input
                    type="text"
                    placeholder="Enter price"
                    id="product-price"
                    name="product-price"
                    required
                    value = {data?.price?? ""}
                    onChange={(e)=>{
                        handleData("price" , e.target.value)
                    }}
                    className="border px-4 py-2 rounded-lg w-full outline-none"
                />
            </div>

             <div className="flex flex-col gap-1">
                <label
                    className="text-gray-500 text-xs"
                    htmlFor="product-price"
                >
                    Sale price <span className="text-red-500">*</span>
                </label>

                <input
                    type="number"
                    placeholder="Enter saleprice "
                    id="product-seleprice"
                    name="product-saleprice"
                    required
                    value = {data?.saleprice?? ""}
                    onChange={(e)=>{
                        handleData("saleprice" , e.target.valueAsNumber)
                    }}
                    className="border px-4 py-2 rounded-lg w-full outline-none"
                />
            </div>

            <div className="flex flex-col gap-1">
                <label
                    className="text-gray-500 text-xs"
                    htmlFor="featured-product"
                >
                    Featured Product <span className="text-red-500">*</span>
                </label>

                <select
                    type="number"
                    placeholder="Enter featured product "
                    id="featured-product"
                    name="featured-product"
                    required
                    value = {data?.isFeatured? "yes" : "no"}
                    onChange={(e)=>{
                        handleData("isFeatured" , e.target.value === "yes"  ? true : false)
                    }}
                    className="border px-4 py-2 rounded-lg w-full outline-none"
                >
                     <option value={"no"}>No</option>
                    <option value={"yes"}>Yes</option>
                </select>
            </div>

        </section>
    );
}