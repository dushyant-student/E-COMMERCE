export default function Description({ product }) {
  const description = product?.description || product?.shortDescription || "No product description has been added yet.";
  return (
    <section className="border-t mt-8 pt-6 flex flex-col gap-3">
      <h2 className="text-xl font-semibold">Product description</h2>
      <div className="text-gray-600 leading-7 whitespace-pre-wrap">
        {description}
      </div>
      {product?.stock !== undefined && <p className="text-sm text-gray-500">Available stock: {product.stock}</p>
      }
    </section>
  )
}
