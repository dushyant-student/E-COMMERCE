"use client";

import { useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import { addDoc, collection, serverTimestamp } from "firebase/firestore";
import { Button } from "@heroui/react";
import toast from "react-hot-toast";
import confetti from "canvas-confetti";
import { db } from "@/app/lib/firebase";
import { useAuth } from "@/context/AuthContext";
import { UpdateCarts } from "@/app/lib/firestore/user/write";

const inputClass = "w-full border px-4 py-3 rounded-lg outline-none focus:ring-2 focus:ring-gray-200";

export default function Checkout({ productList = [] }) {
  const [loading, setLoading] = useState(false);
  const [address, setAddress] = useState({ fullName: "", mobile: "", email: "", addressLine1: "", addressLine2: "", city: "", state: "", pincode: "", orderNote: "" });
  const [acceptedTerms, setAcceptedTerms] = useState(false);
  const router = useRouter();
  const { user } = useAuth();



  const totalPrice = useMemo(() => productList.reduce((sum, item) => sum + Number(item?.quantity || 1) * Number(item?.product?.saleprice || item?.product?.price || 0), 0), [productList]);
  const updateAddress = (key, value) => setAddress((old) => ({ ...old, [key]: value }));



async function handlePlaceOrder(event) {
  event.preventDefault();

  if (!user?.uid) return router.push("/login");

  if (!productList.length) {
    return toast.error("Your cart is empty.");
  }

  if (totalPrice <= 0) {
    return toast.error("Order total must be greater than zero.");
  }

  if (
    !address.fullName.trim() ||
    !/^\d{10}$/.test(address.mobile) ||
    !address.addressLine1.trim() ||
    !address.city.trim() ||
    !address.state.trim() ||
    !/^\d{6}$/.test(address.pincode)
  ) {
    return toast.error("Please enter valid delivery details.");
  }

  if (!acceptedTerms) {
    return toast.error("Please accept the terms and conditions.");
  }

  // Every product must have an owner
  const invalidProduct = productList.find(
    (item) => !item.product?.userId
  );

  if (invalidProduct) {
    return toast.error("Product seller information is missing.");
  }

  setLoading(true);

  try {
    const { doc, collection, writeBatch, serverTimestamp } =
      await import("firebase/firestore");

    const batch = writeBatch(db);

    const orderRef = doc(collection(db, "orders"));

    // CREATE ORDER ITEMS
    const orderItems = productList.map((item, index) => ({
      lineId: `${item.product.id}_${index}`,
      productId: item.product.id,
      sellerId: item.product.userId,
      title: item.product.title || "Product",
      imageURL: item.product.featureImageURL || "",
      unitPrice: Number(
        item.product.saleprice || item.product.price || 0
      ),
      quantity: Number(item.quantity || 1),
      status: "Pending",
    }));

    // MAIN CUSTOMER ORDER
    batch.set(orderRef, {
      userId: user.uid,
      customer: { ...address },
      items: orderItems,
      total: totalPrice,
      status: "Pending",
      createdAt: serverTimestamp(),
    });

    // GROUP PRODUCTS BY SELLER
    const sellerGroups = {};

    orderItems.forEach((item) => {
      if (!sellerGroups[item.sellerId]) {
        sellerGroups[item.sellerId] = [];
      }

      sellerGroups[item.sellerId].push(item);
    });

    // CREATE SEPARATE SELLER ORDERS
    Object.entries(sellerGroups).forEach(([sellerId, items]) => {
      const sellerOrderId = `${sellerId}_${orderRef.id}`;

      const sellerOrderRef = doc(
        db,
        "sellerOrders",
        sellerOrderId
      );

      const sellerTotal = items.reduce(
        (sum, item) =>
          sum + item.unitPrice * item.quantity,
        0
      );

      batch.set(sellerOrderRef, {
        sellerId,
        orderId: orderRef.id,
        userId: user.uid,
        customer: { ...address },
        items,
        total: sellerTotal,
        status: "Pending",
        createdAt: serverTimestamp(),
      });
    });

    // SAVE ALL DOCUMENTS
    await batch.commit();

    await UpdateCarts({
      uid: user.uid,
      list: [],
    });

    toast.success("Your order has been placed successfully.");

    confetti({
      particleCount: 90,
      spread: 65,
      origin: { y: 0.7 },
    });

    router.push(`/account?order=${orderRef.id}`);

  } catch (error) {
    console.error("Place order error:", error);
    toast.error(error.message || "Unable to place order.");

  } finally {
    setLoading(false);
  }
}

 



  return <form onSubmit={handlePlaceOrder} className="grid grid-cols-1 lg:grid-cols-2 gap-5">

    <section className="border rounded-xl p-5 flex flex-col gap-4">
      <div><h1 className="text-xl font-semibold">Delivery details</h1><p className="text-sm text-gray-500">Where should we deliver your order?</p></div>
      <input required value={address.fullName} onChange={(e) => updateAddress("fullName", e.target.value)} placeholder="Full name" className={inputClass} />
      <input required inputMode="numeric" maxLength={10} value={address.mobile} onChange={(e) => updateAddress("mobile", e.target.value.replace(/\D/g, "").slice(0, 10))} placeholder="10-digit mobile number" className={inputClass} />
      <input type="email" value={address.email} onChange={(e) => updateAddress("email", e.target.value)} placeholder="Email (optional)" className={inputClass} />
      <input required value={address.addressLine1} onChange={(e) => updateAddress("addressLine1", e.target.value)} placeholder="House no., street, area" className={inputClass} />
      <input value={address.addressLine2} onChange={(e) => updateAddress("addressLine2", e.target.value)} placeholder="Landmark (optional)" className={inputClass} />
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        <input required value={address.city} onChange={(e) => updateAddress("city", e.target.value)} placeholder="City" className={inputClass} />
        <input required value={address.state} onChange={(e) => updateAddress("state", e.target.value)} placeholder="State" className={inputClass} />
      </div>
      <input required inputMode="numeric" maxLength={6} value={address.pincode} onChange={(e) => updateAddress("pincode", e.target.value.replace(/\D/g, "").slice(0, 6))} placeholder="6-digit PIN code" className={inputClass} />
      <textarea rows={3} value={address.orderNote} onChange={(e) => updateAddress("orderNote", e.target.value)} placeholder="Delivery note (optional)" className={inputClass} />
    </section>


    <section className="border rounded-xl p-5 flex flex-col gap-4 h-fit">
      <h2 className="text-xl font-semibold">Order summary</h2>

      {productList.map((item) => <div key={item.id} className="flex items-center gap-3">


        <img src={item.product?.featureImageURL || "/file.svg"} alt={item.product?.title || "Product"} className="w-14 h-14 object-cover rounded-lg bg-gray-100" />
        <div className="flex-1 min-w-0"><p className="text-sm font-medium truncate">{item.product?.title}</p><p className="text-xs text-gray-500">₹{item.product?.saleprice || item.product?.price} × {item.quantity || 1}</p></div>
        <p className="font-semibold">₹{(Number(item.product?.saleprice || item.product?.price || 0) * Number(item.quantity || 1)).toLocaleString("en-IN")}</p>
      </div>
      )}


      <div className="border-t pt-4 flex justify-between font-semibold">
        <span>Total</span>
        <span>
          ₹{totalPrice.toLocaleString("en-IN")}
        </span>
      </div>

      
      <label className="flex items-start gap-2 text-sm text-gray-600">
        <input type="checkbox" checked={acceptedTerms} onChange={(e) => setAcceptedTerms(e.target.checked)} className="mt-1" />
        I agree to the terms and conditions.
      </label>
      <Button type="submit" isLoading={loading} isDisabled={loading || !productList.length} className="w-full bg-black text-white">Place order</Button>
      <p className="text-xs text-gray-500">No online payment is collected on this checkout page.</p>
    </section>
  </form>;
}
