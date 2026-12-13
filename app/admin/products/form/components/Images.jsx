
import { useEffect, useState } from "react";

export default function Images({
  data,
  featureImage,
  setFeatureImage,
  imageList,
  setImageList,
}) {
  const [existingImages, setExistingImages] = useState([]);

  // Existing images from Firestore
  useEffect(() => {
    setExistingImages(data?.imageListURL || []);
  }, [data?.imageListURL]);

  // Feature image preview
  const featurePreview = featureImage
    ? URL.createObjectURL(featureImage)
    : data?.featureImageURL?.url || data?.featureImageURL || "";

  // New image previews
  const newImagePreviews = imageList.map((item) => ({
    url: URL.createObjectURL(item),
    file: item,
  }));


  console.log(newImagePreviews)
  return (
    <section className="flex-1 flex flex-col gap-3 bg-white border p-4 rounded-xl">
      <h1 className="font-semibold">Images</h1>

      {/* Feature Image */}
      <div className="flex flex-col gap-2">
        {featurePreview && (
          <div className="flex justify-center">
            <img
              src={featurePreview}
              className="h-24 w-24 object-cover rounded-lg"
              alt="Feature"
            />
          </div>
        )}

        <label className="text-gray-500 text-xs">
          Feature Image <span className="text-red-500">*</span>
        </label>

        <input
          type="file"
          accept="image/*"
          onChange={(e) => {
            const file = e.target.files?.[0];
            if (file) setFeatureImage(file);
          }}
          className="border px-4 py-2 rounded-lg w-full"
        />
      </div>

      {/* Existing Images */}
      <div className="flex flex-col gap-2">
        <label className="text-gray-500 text-xs">
          Existing Images
        </label>

        <div className="flex flex-wrap gap-2">
          {existingImages.map((item, index) => (
            <div key={index} className="relative">
              <img
                src={typeof item === "string" ? item : item.url}
                className="h-20 w-20 object-cover rounded-lg"
                alt=""
              />

              <button
                type="button"
                onClick={() =>
                  setExistingImages((prev) =>
                    prev.filter((_, i) => i !== index)
                  )
                }
                className="absolute -top-2 -right-2 bg-red-500 text-white rounded-full w-5 h-5"
              >
                ×
              </button>
            </div>
          ))}
        </div>
      </div>

      {/* New Images */}
      <div className="flex flex-col gap-2">
        <label className="text-gray-500 text-xs">
          Add More Images
        </label>

        <div className="flex flex-wrap gap-2">
          {newImagePreviews.map((item, index) => (
            <img
              key={index}
              src={item.url}
              className="h-20 w-20 object-cover rounded-lg"
              alt=""
            />
          ))}
        </div>

        <input
          type="file"
          multiple
          accept="image/*"
          onChange={(e) => {
            setImageList((prev) => [
              ...prev,
              ...Array.from(e.target.files || []),
            ]);
            e.target.value = "";
          }}
          className="border px-4 py-2 rounded-lg w-full"
        />
      </div>
    </section>
  );
}
