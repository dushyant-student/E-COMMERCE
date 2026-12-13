
"use client";

import {
  collection,
  onSnapshot,
  query,
  where,
} from "firebase/firestore";

import { db } from "@/app/lib/firebase";

// REALTIME ORDERS BY USER ID
export const subscribeUserOrders = (
  userId,
  callback,
  onError
) => {
  if (!userId) {
    callback([]);
    return () => {};
  }

  const q = query(
    collection(db, "orders"),
    where("userId", "==", userId)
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
