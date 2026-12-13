import React from 'react'
import Photos from './components/Photos';
import { getProduct } from '@/app/lib/firestore/products/read_server';
import Details from './components/Details';
import Reviews from './components/Reviews';
import RelatedProducts from './components/RelatedProducts';
import Description from './components/Description';

export default async function page({ params }) {
    const { productid } = await params;

    const product = await getProduct({ id: productid });

    if (!product) return <main className='p-10 text-center'>
        <h1 className='text-xl font-semibold'>Product not found</h1>
    </main>;

    return (
        <main className='p-5 md:p-10 '>
            <section className='flex flex-col md:flex-row gap-8'>
                <Photos imageList={[product?.featureImageURL, ...(product?.imageList || [])]} title={product?.title} />
                <Details product={product} />
            </section>


            <Description product={product} />
            <Reviews productid={productid} />
            <RelatedProducts categoryid={product?.categoryId} />

        </main>
    )
}
