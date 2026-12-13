
import {
  doc,
  updateDoc,
  serverTimestamp,
} from "firebase/firestore";

import { db } from "@/app/lib/firebase";

// UPDATE ORDER STATUS
export const updateOrderStatus = async (orderId, status) => {
  if (!orderId) {
    throw new Error("Order ID is required");
  }

  await updateDoc(doc(db, "orders", orderId), {
    status,
    updatedAt: serverTimestamp(),
  });

  return true;
};
