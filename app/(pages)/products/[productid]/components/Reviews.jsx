
import { collection, getDocs, query, where } from "firebase/firestore";
import { db } from "@/app/lib/firebase";
import ReviewForm from "./ReviewForm";


export default async function Reviews({ productid }) {
  let reviews = [];

  try {
    const snapshot = await getDocs(
      query(
        collection(db, "reviews"),
        where("productId", "==", productid)
      )
    );

    reviews = snapshot.docs.map((item) => {
      const data = item.data();

      return {
        id: item.id,
        userName: data.userName || "Customer",
        rating: Number(data.rating) || 0,
        comment: data.comment || "",
      };
    });
  } catch (error) {
    console.error("Unable to load reviews:", error.message);
  }

  return (
    <section className="border-t mt-8 pt-6 flex flex-col gap-5">

      <div className="flex justify-between items-center">
        <h2 className="text-xl font-semibold">
          Customer reviews
        </h2>

        <span className="text-sm text-gray-500">
          {reviews.length} review(s)
        </span>
      </div>

      {/* Add Review Form */}
      <ReviewForm productid={productid} />

      <label className="block text-md font-medium text-blue-400">
      Product Reviews...
      </label>

      {/* Display Reviews */}
      {!reviews.length ? (
        <p className="text-sm text-gray-500">
          No reviews yet. Be the first to review!
        </p>
      ) : (
        reviews.map((review) => (
          <article key={review.id} className="border-b pb-4">
            <div className="flex justify-between items-center">
              <p className="font-medium">
                {review.userName}
              </p>

              <p className="text-amber-500">
                {"★".repeat(
                  Math.min(5, Math.max(0, review.rating))
                )}
                <span className="text-gray-300">
                  {"★".repeat(5 - Math.min(5, Math.max(0, review.rating)))}
                </span>
              </p>
            </div>

            <p className="text-sm text-gray-600 mt-1">
              {review.comment}
            </p>

          </article>
        ))
      )}

    </section>
  );
}
