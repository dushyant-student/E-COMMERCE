"use client"

import Link from "next/link";
import Slider from "react-slick";

export default function Catagories({ categories }) {

  var settings = {
    dots: true,
    infinite: false,
    speed: 500,
    slidesToShow: 6,
    slidesToScroll: 5,
    initialSlide: 0,
    responsive: [
      {
        breakpoint: 1024,
        settings: {
          slidesToShow: 5,
          slidesToScroll: 4,
          infinite: true,
          dots: true
        }
      },
      {
        breakpoint: 600,
        settings: {
          slidesToShow: 4,
          slidesToScroll: 3,
          initialSlide: 3
        }
      },
      {
        breakpoint: 480,
        settings: {
          slidesToShow: 3,
          slidesToScroll: 2
        }
      }
    ]
  };


  return (
    <div className="">
      <div className="flex justify-center">
        <h1 className="font-semibold text-xl p-4  ">Shop By Category</h1>
      </div>
      <Slider {...settings}  >
        {(categories?.length <= 2
          ? [...categories] 
            :
            categories )?.map((category) => {
          
          return (
            <Link href={`/categories/${category?.id}`}  >
            
              <div className="flex flex-col items-center  ">
                  
                  <img src={category?.imageURL} className="md:h-32 md:w-32 rounded-full border object-cover " />
                  <h1 className="md:text-sm font-semibold text-center"> {category.name} </h1>
                
              </div>
            </Link>

          )
        })
        }
      </Slider  >
    </div>
  );
}