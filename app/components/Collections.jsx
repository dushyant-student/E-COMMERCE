"use client"

import Link from "next/link";
import Slider from "react-slick";



export default function Collections({ collections }) {
  var settings = {
    dots: true,
    infinite: false,
    speed: 500,
    slidesToShow: 5,
    slidesToScroll: 3,
    initialSlide: 0,
    responsive: [
      {
        breakpoint: 1024,
        settings: {
          slidesToShow: 4,
          slidesToScroll: 3,
          infinite: true,
          dots: true
        }
      },
      {
        breakpoint: 600,
        settings: {
          slidesToShow: 2,
          slidesToScroll: 2,
          initialSlide: 2
        }
      },
      {
        breakpoint: 480,
        settings: {
          slidesToShow: 2,
          slidesToScroll: 1
        }
      }
    ]
  };


  return (
    <div className=" p-5 bg-blue-50 overflow-hidden">
      <Slider {...settings}>

        {collections?.map((collection) => {
          return (
            <div className="flex h-45 " key={collection?.id}  >
              
              <Link href={`/collections/${collection?.id}`} >
                <div className="flex flex-col justify-center items-center gap-2 " >
                  <img className="h-16 md:h-36 rounded-md " src={collection?.image?.url} alt={collection?.title} />
                  {collection?.subTitle}
                </div>
              </Link>

            </div>

          )
        })}

      </Slider  >
    </div>
  );
}