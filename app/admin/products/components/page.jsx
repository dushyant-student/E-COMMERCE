import React from 'react'
import Link from 'next/link'

function page() {
  return (
    <main className='p-5'>
        <h1 className='text-xl font-semibold' >New product</h1>
        <Link href={`/admin/products/form`} >
        <button className='bg-[#313131] text-sm text-white px-4 py-2 rounded-lg' >
          create
        </button>
        </Link>
    </main>
  )
}

export default page;