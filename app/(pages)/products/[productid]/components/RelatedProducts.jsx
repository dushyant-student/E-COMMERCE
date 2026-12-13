import { ProductCart } from '@/app/components/Products'
import { getProductsByCategory } from '@/app/lib/firestore/products/read_server'
import React from 'react'

export default async function RelatedProducts({ categoryid }) {

  const products = await getProductsByCategory({ categoryid: categoryid })


  return (
    <div className='flex justify-centercenter'>
      <div className="flex flex-col gap-5 max-w-[900] p-5">
        <h1 className="text-center font-bold text-semibold">Related products </h1>
        <div className="max-w-[900] grid grid-cols-2 md:grid-cols-3 lg:grid-cols-3 gap-4 md:gap-5 ">
          {
            products.map((item) => {
              return <ProductCart product={item} key={item.id} />
            }
            )}
        </div>
      </div>
    </div>
  )
}
