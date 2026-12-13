
"use client";

import { useState } from "react";
import { addDoc, collection, serverTimestamp } from "firebase/firestore";
import { db } from "@/app/lib/firebase";
import { useRouter } from "next/navigation";
import { useAuth } from "@/context/AuthContext";

export default function ReviewForm({ productid }) {
  const { user } = useAuth();
  const router = useRouter();

  const [rating, setRating] = useState(5);
  const [comment, setComment] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!user) {
      alert("Please login to add a review.");
      return;
    }

    if (!comment.trim()) {
      alert("Please write your review.");
      return;
    }

    try {
      setLoading(true);

      
        await addDoc(collection(db, "reviews"), {
        productId: productid,
        userId: user.uid,
        userName: user.displayName || user.email || "Customer",
        userImage: user.photoURL || "",
        rating: rating,
        comment: comment.trim(),
        timestampCreate: serverTimestamp(),
        });


      setComment("");
      setRating(5);

      alert("Review added successfully!");

      router.refresh();

    } catch (error) {
      console.error("Review error:", error);
      alert("Unable to add review. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="border rounded-xl p-4 flex flex-col gap-4"
    >

      <h3 className="font-semibold text-lg">
        Write a customer review
      </h3>

      {!user ? (
        <p className="text-sm text-gray-500">
          Please login to write a review.
        </p>
      ) : (
        <>
          {/* Star Rating */}
          <div>
            <label className="block text-sm font-medium mb-2">
              Your Rating
            </label>

            <div className="flex gap-1">
              {[1, 2, 3, 4, 5].map((star) => (
                <button
                  key={star}
                  type="button"
                  onClick={() => setRating(star)}
                  className={`text-3xl ${
                    star <= rating
                      ? "text-amber-400"
                      : "text-gray-300"
                  }`}
                >
                  ★
                </button>
              ))}
            </div>
          </div>

          {/* Comment */}
          <div>
            <label className="block text-sm font-medium mb-2">
              Your Review
            </label>

            <textarea
              value={comment}
              onChange={(e) => setComment(e.target.value)}
              placeholder="Share your experience with this product..."
              rows={4}
              maxLength={1000}
              required
              className="w-full border rounded-lg p-3 outline-none focus:ring-black"
            />
            <p className="text-xs text-gray-400 text-right">
              {comment.length}/1000
            </p>
          </div>

          <button
            type="submit"
            disabled={loading || !comment.trim()}
            className="bg-black text-white rounded-lg py-3 px-5 disabled:opacity-50"
          >
            {loading ? "Submitting..." : "Submit Review"}
          </button>
        </>
      )}

    </form>
  );
}
