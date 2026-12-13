import { collection, getDocs, query, where } from "firebase/firestore";
import { db } from "@/app/lib/firebase";

export default async function Reviews({ productid }) {
  let reviews = [];
  try {
    const snapshot = await getDocs(query(collection(db, "reviews"),
      where("productId", "==", productid)));


    reviews = snapshot.docs.map((item) => ({ id: item.id, ...item.data() }));
  } catch (error) {
    console.error("Unable to load product reviews:", error.message);
  }
  return (
    <section className="border-t mt-8 pt-6 flex flex-col gap-4">
      <div className="flex justify-between items-center">
        <h2 className="text-xl font-semibold">Customer reviews</h2>
        <span className="text-sm text-gray-500">{reviews.length} review(s)</span>
      </div>
      {
        !reviews.length ?
          <p className="text-sm text-gray-500">No reviews yet.</p>
          : reviews.map((review) => <article key={review.id} className="border-b pb-3">
            <div className="flex items-center justify-between"><p className="font-medium">
              {review.userName || "Customer"}
            </p>
              <p className="text-amber-500">
                {"★".repeat(Math.min(5, Math.max(0, Number(review.rating) || 0)))}
              </p>
            </div>
            <p className="text-sm text-gray-600 mt-1">{review.comment}</p>
          </article>)
      }
    </section>
  );
}
