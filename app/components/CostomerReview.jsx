import { Rating } from '@mui/material'
import React from 'react'

export default function CostomerReview() {

    const list = [
        {
            name: "John Doe",
            rating: "4.5",
            imageLink: "/customers/customer1.jpg"
        },
        {
            name: "Alice",
            rating: "3.5",
            imageLink: "/customers/customer2.jpg"
        },
        {
            name: "Neeky",
            rating: "6.5",
            imageLink: "/customers/customer3.jpg"
        },
        {
            name: "Emma",
            rating: "3.5",
            imageLink: "/customers/customer4.jpg"
        }
    ]

    return (
        <section className='flex justify-center items-center w-full flex-col gap-3 '>
           
                <h1 className='text-center font-semibold text-lg'>Our loves form</h1>
                <div className='flex gap-24'>
                    {
                        list?.map((item) => {
                            return (
                                <div key={item.name} className='flex flex-col gap-3 p-4 rounded-sm justify-center items-center boreder '>
                                    <img src={item.imageLink}
                                        className='h-32 w-32 rounded-full object-cover'
                                        alt=""
                                    />
                                    <h1>{item.name}</h1>
                                    <Rating
                                        name="size-small"
                                        defaultValue={item.rating}
                                        size="small"
                                        readOnly={"true"} />

                                </div>
                            )
                        })
                    }

                </div>
            
        </section>
    )
}
