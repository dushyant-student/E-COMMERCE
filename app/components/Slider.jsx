"use client"
import { AuthProvider } from "@/context/AuthContext";
import Link from "next/link";
import Slider from "react-slick";
import FavoritesButton from "./FavoritesButton";
import AddToCartButton from "./AddToCartButton";

export default function FeaturedProductsSlider({ featuredProducts }) {

  var settings = {
    dots: true,
    infinite: true,
    speed: 500,
    slidesToShow: 1,
    slidesToScroll: 1,
  }


  return (
    <div className="overflow-hidden" >
      <Slider {...settings}>

        {featuredProducts?.map((products) => {
          return (
            <div key={products?.id}>
              <div className="flex flex-col-reverse md:flex-row gap-4 bg-[#e9e9e9] p-2 md:p-12 w-full">
                <div className="flex-1 flex-col md:gap-10 gap-4" key={products?.id}>
                  <h1 className="text-2xl font-bold">NEW FASION </h1>
                  <div className="flex flex-col gap-4">
                    <Link href={`products/${products?.id}`}>
                      <h1 className="text-4xl font-bold">{products?.title}</h1>
                    </Link>
                    <p className="text-gray-500 mt-5">{products?.description}</p>
                    <p className="text-xl font-bold mt-5">${products?.price}</p>
                  </div>


                  <AuthProvider>
                    <div className="flex items-center gap-10 ">
                      <Link href={`/checkout?type=buynow&productId=${products?.id}`}>
                        <button className="bg-blue-500 py-2 px-4 text-white rounded-xl">
                          Buy Now
                        </button>
                      </Link>

                      <AddToCartButton productid={products?.id} type={"large"} />
                      <FavoritesButton productid={products?.id} />

                    </div>
                  </AuthProvider>
                </div>

                <div>
                  <Link href={`products/${products?.id}`}>
                    <img src={products?.featureImageURL} alt={products?.title} className="h-60 rounded-sm" />
                  </Link>
                </div>

              </div>

            </div>
          )
        })}

      </Slider  >
    </div>
  );
}