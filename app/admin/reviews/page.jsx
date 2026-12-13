"use client";

import { useEffect, useState } from "react";
import { collection, onSnapshot } from "firebase/firestore";
import { db } from "@/app/lib/firebase";

export default function AdminReviewsPage() {
  const [reviews, setReviews] = useState([]);
  const [loading, setLoading] = useState(true);
  useEffect(() => onSnapshot(collection(db, "reviews"), (snapshot) => { setReviews(snapshot.docs.map((item)=>({id:item.id,...item.data()}))); setLoading(false); }, () => setLoading(false)), []);
  return <main className="p-5 md:p-8 flex flex-col gap-5"><h1 className="text-2xl font-bold">Product reviews</h1>{loading ? <p>Loading reviews...</p> : !reviews.length ? <p className="border rounded-xl p-6 text-gray-500">No reviews have been submitted yet.</p> : reviews.map((review)=><article key={review.id} className="border rounded-xl p-4"><div className="flex justify-between gap-3"><p className="font-semibold">{review.userName || "Customer"}</p><p className="text-amber-500">{"★".repeat(Number(review.rating)||0)}</p></div><p className="text-sm text-gray-600 mt-2">{review.comment}</p><p className="text-xs text-gray-400 mt-2">Product ID: {review.productId}</p></article>)}</main>;
}
