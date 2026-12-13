"use client";



import { useState } from "react";


export default function Photos({ imageList = [], title = "Product" }) {

  // Convert all images into URL strings
  const images = [
    ...new Set(
      imageList
        .map((image) =>
          typeof image === "string" ? image : image?.url
        )
        .filter(Boolean)
    ),
  ];



  const [selected, setSelected] = useState("");

  if (!images.length) {
    return (
      <div className="w-full md:w-1/2 min-h-64 rounded-xl bg-gray-100 flex items-center justify-center text-gray-400">
        No product image
      </div>
    );
  }


  const active = images.includes(selected) ? selected : images[0];

  return (
    <div className="w-full md:w-1/2 flex flex-col gap-3">

      {/* Main Image */}
      <div className="bg-gray-50 rounded-xl flex justify-center items-center min-h-72">
        <img
          src={active}
          alt={title}
          className="max-h-120 w-full object-contain"
        />
      </div>


      <div className="flex flex-wrap gap-2">
        {images.map((image, index) => (
          <button
            type="button"
            key={index}
            onClick={() => setSelected(image)}
            className={`border rounded-lg p-1 ${active === image
                ? "border-black"
                : "border-gray-200"
              }`}
          >
            <img
              src={image}
              alt={`${title} thumbnail`}
              className="w-16 h-16 object-cover rounded"
            />
          </button>
        ))}
      </div>

    </div>
  );
}
