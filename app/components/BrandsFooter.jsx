"use client"

import Slider from "react-slick";

export default function FooterBrands({ footerBrands }) {

  var settings = {
    dots: true,
    infinite: false,
    speed: 500,
    slidesToShow: 5,
    slidesToScroll: 5,
    initialSlide: 0,
    responsive: [
      {
        breakpoint: 1024,
        settings: {
          slidesToShow: 4,
          slidesToScroll: 4,
          infinite: true,
          dots: true
        }
      },
      {
        breakpoint: 600,
        settings: {
          slidesToShow: 3,
          slidesToScroll: 3,
          initialSlide: 3
        }
      },
      {
        breakpoint: 480,
        settings: {
          slidesToShow: 2,
          slidesToScroll: 2
        }
      }
    ]
  };

  
  return (
    <div className="p-10  ">
      <div className="flex justify-center pb-2">
          <h1 className="font-semibold text-xl ">Brands </h1>
      </div>

    
      <Slider {...settings}>
        {footerBrands?.map((brands) => {
          return (
            
                <div className="h-16 w-45 border rounded-lg gap-5 py-2">
                  <img src={brands?.imageURL?.url} className="h-full w-full object-contain"/>
                </div>
          )
        })}

      </Slider  >
    </div>
  );
}