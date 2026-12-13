
import {
  collection,
  getDocs,
  query,
  where,
} from "firebase/firestore";

import { db } from "@/app/lib/firebase";

// GET SELLER ORDERS
export const getSellerOrders = async (sellerId) => {
  if (!sellerId) return [];

  const q = query(
    collection(db, "sellerOrders"),
    where("sellerId", "==", sellerId)
  );

  const snapshot = await getDocs(q);

  return snapshot.docs.map((item) => {
    const data = item.data();

    return {
      id: item.id,
      ...data,
      createdAt: data.createdAt?.toDate?.().toISOString() || null,
    };
  });
};
