import { ProductCart } from "@/app/components/Products";
import { getCategories } from "@/app/lib/firestore/categories/read_server";
import { getProductsByCategory } from "@/app/lib/firestore/products/read_server";


export default async function Page({ params }) {
    const { categoryid } = await params;
    const category = await getCategories({ id: categoryid })
    const products = await getProductsByCategory({ categoryid: categoryid });
    if (!category) {
        return <main className="p-10 text-center">Category not found.</main>;
    }

    
    if (products?.length == 0) {

        return  <div className="flex flex-col justify-center items-center p-5 mt-5 md:px-10 md:py-5 w-full">
             <h1 className="text-center font-bold text-semibold text-4xl mb-8">{category.name}</h1>
            <h1 className="font-bold" >Product Is Not Avilable!</h1>
        </div>

    }



    return (
        <main className="flex justify-center p-5 md:px-10 md:py-5 w-full">
            <div className="flex flex-col gap-6 max-w-[900] p-5">
                <h1 className="text-center font-bold text-semibold text-4xl">{category.name}</h1>

                <div className="max-w-[900] grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 justify-self-center justify-center items-center gap-4 md:gap-5 ">
                    {
                        products.map((item) => {
                            return <ProductCart product={item} key={item.id} />
                        }
                        )}
                </div>

            </div>
        </main>
    )
}