
import {
  doc,
  runTransaction,
  serverTimestamp,
} from "firebase/firestore";

import { db } from "@/app/lib/firebase";

// UPDATE SELLER PRODUCT STATUS
export const updateOrderStatus = async ({
  sellerOrderId,
  sellerId,
  lineId,
  status,
}) => {
  if (!sellerOrderId || !sellerId || !lineId || !status) {
    throw new Error("Required order information is missing.");
  }

  await runTransaction(db, async (transaction) => {
    const sellerOrderRef = doc(
      db,
      "sellerOrders",
      sellerOrderId
    );

    const sellerSnapshot = await transaction.get(sellerOrderRef);

    if (!sellerSnapshot.exists()) {
      throw new Error("Seller order not found.");
    }

    const sellerOrder = sellerSnapshot.data();

    // VERIFY SELLER OWNERSHIP
    if (sellerOrder.sellerId !== sellerId) {
      throw new Error("You cannot update another seller's order.");
    }

    const orderRef = doc(db, "orders", sellerOrder.orderId);

    const orderSnapshot = await transaction.get(orderRef);

    if (!orderSnapshot.exists()) {
      throw new Error("Main order not found.");
    }

    const sellerItem = sellerOrder.items.find(
      (item) => item.lineId === lineId
    );

    if (!sellerItem) {
      throw new Error("Product not found in seller order.");
    }

    const mainOrder = orderSnapshot.data();

    const updatedSellerItems = sellerOrder.items.map((item) =>
      item.lineId === lineId
        ? { ...item, status }
        : item
    );

    const updatedMainItems = mainOrder.items.map((item) =>
      item.lineId === lineId && item.sellerId === sellerId
        ? { ...item, status }
        : item
    );

    transaction.update(sellerOrderRef, {
      items: updatedSellerItems,
      updatedAt: serverTimestamp(),
    });

    transaction.update(orderRef, {
      items: updatedMainItems,
      updatedAt: serverTimestamp(),
    });
  });

  return true;
};
