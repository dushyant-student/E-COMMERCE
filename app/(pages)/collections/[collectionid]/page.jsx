import { ProductCart } from "@/app/components/Products";
import { getCollection } from "@/app/lib/firestore/collections/read_server";
import { getProduct } from "@/app/lib/firestore/products/read_server";

export default async function Page({params}){
    const {collectionid} =await params ;
    const collection = await getCollection({id : collectionid})
    
    if (!collection) return <main className="p-10 text-center">Collection not found.</main>;

    if (collection?.length == 0) {

        return  <div className="flex flex-col justify-center items-center p-5 mt-5 md:px-10 md:py-5 w-full">
             <h1 className="text-center font-bold text-semibold text-4xl mb-8">{collection.name}</h1>
            <h1 className="font-bold" >Product Is Not Avilable!</h1>
        </div>

    }
    
    return  (
        <main className="flex justify-center p-5 md:px-10 md:py-5 w-full" key={collectionid}>
            <div className="flex flex-col gap-6 max-w-[900] p-5">
                <div className="flex flex-w justify-center">
                    {(collection?.imageURL?.url || collection.image?.url) && <img className="h-78 object-contain rounded-sm" src={collection.imageURL.url || collection.image.url} alt={collection.title} />}
                </div>
                    <h1 className="text-center font-bold text-semibold text-4xl">{collection.title}</h1>
                    <h1 className="text-center text-gray-500 ">{collection.subTitle}</h1>

                    <div className="max-w-[900] grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 justify-self-center justify-center items-center gap-4 md:gap-5 ">
                        {
                        collection?.products?.map((id)=>{
                           
                                return <Product  id={id}  key={id}/>
                        }
                        )}
                    </div>
                </div>
        </main>
        )
}

async function Product({id}){
    const product = await getProduct({id})
    
    return <ProductCart product = {product}/>
}