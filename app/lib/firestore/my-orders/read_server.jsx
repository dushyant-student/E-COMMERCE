
import {
  collection,
  getDocs,
  query,
  where,
} from "firebase/firestore";

import { db } from "@/app/lib/firebase";

// GET ORDERS BY USER ID (SERVER)
export const getOrdersByUserId = async (userId) => {
  if (!userId) return [];

  const q = query(
    collection(db, "orders"),
    where("userId", "==", userId)
  );

  const snapshot = await getDocs(q);

  return snapshot.docs.map((item) => {
    const data = item.data();

    return {
      id: item.id,
      ...data,
      createdAt: data.createdAt?.toDate?.().toISOString() || null,
      updatedAt: data.updatedAt?.toDate?.().toISOString() || null,
    };
  });
};
