
"use client";

import {
  collection,
  onSnapshot,
  query,
  where,
} from "firebase/firestore";

import { db } from "@/app/lib/firebase";

// REALTIME SELLER ORDERS
export const subscribeSellerOrders = (
  sellerId,
  callback,
  onError
) => {
  if (!sellerId) {
    callback([]);
    return () => {};
  }

  const q = query(
    collection(db, "sellerOrders"),
    where("sellerId", "==", sellerId)
  );

  return onSnapshot(
    q,
    (snapshot) => {
      const orders = snapshot.docs.map((item) => ({
        id: item.id,
        ...item.data(),
      }));

      orders.sort(
        (a, b) =>
          (b.createdAt?.seconds || 0) -
          (a.createdAt?.seconds || 0)
      );

      callback(orders);
    },
    (error) => onError?.(error)
  );
};
