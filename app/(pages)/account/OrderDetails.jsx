
"use client";

import { useEffect, useState } from "react";
import { useSearchParams } from "next/navigation";
import { doc, getDoc } from "firebase/firestore";
import { db } from "@/app/lib/firebase";
import { useAuth } from "@/context/AuthContext";
import Link from "next/link";
import { Package, ArrowLeft, CheckCircle2, Clock, ShoppingBag, Truck, } from "lucide-react";



export default function OrderDetails() {
  const { user, isLoading } = useAuth();

  const searchParams = useSearchParams();
  const orderId = searchParams.get("order");
  const [order, setOrder] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    if (isLoading) return;

    if (!user) {
      setError("Please login to view your order.");
      setLoading(false);
      return;
    }

    if (!orderId) {
      setError("Order ID not found.");
      setLoading(false);
      return;
    }

    let active = true;

    const fetchOrder = async () => {
      try {
        setLoading(true);
        setError("");

        const snapshot = await getDoc(doc(db, "orders", orderId));

        if (!snapshot.exists()) {
          throw new Error("Order not found.");
        }

        const orderData = {
          id: snapshot.id,
          ...snapshot.data(),
        };

        // Verify order ownership
        if (orderData.userId !== user.uid) {
          throw new Error("You are not authorized to view this order.");
        }

        if (active) {
          setOrder(orderData);
        }

      } catch (err) {

        if (active) {
          setError(err.message || "Unable to load order.");
        }

      } finally {
        if (active) setLoading(false);
      }
    };

    fetchOrder();

    return () => {
      active = false;
    };

  }, [orderId, user, isLoading]);

  const formatPrice = (price) =>
    new Intl.NumberFormat("en-IN", {
      style: "currency",
      currency: "INR",
      maximumFractionDigits: 2,
    }).format(Number(price) || 0);

  const formatDate = (timestamp) => {
    if (!timestamp) return "Date unavailable";

    const date = timestamp?.toDate
      ? timestamp.toDate()
      : new Date(timestamp);

    if (Number.isNaN(date.getTime())) return "Date unavailable";

    return date.toLocaleString("en-IN", {
      day: "numeric",
      month: "long",
      year: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    });
  };

  if (isLoading || loading) {
    return (
      <div className="min-h-[60vh] flex items-center justify-center">
        <div className="flex flex-col items-center gap-3">
          <div className="w-10 h-10 border-4 border-gray-200 border-t-black rounded-full animate-spin" />
          <p className="text-sm text-gray-500">Loading your order...</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <main className="min-h-[60vh] flex items-center justify-center px-5">
        <div className="text-center max-w-md">
          <Package size={45} className="mx-auto text-gray-400 mb-4" />

          <h1 className="text-2xl font-bold">Order unavailable</h1>

          <p className="text-gray-500 mt-3">{error}</p>

          <Link
            href={user ? "/account" : "/login"}
            className="inline-flex mt-7 bg-black text-white px-6 py-3 rounded-xl"
          >
            {user ? "Back to Account" : "Login"}
          </Link>
        </div>
      </main>
    );
  }

  const items = order?.items || [];

  const status = String(order?.status || "Pending");
  const normalizedStatus = status.toLowerCase();

  const statusStyles = {
    delivered: "bg-green-100 text-green-700",
    cancelled: "bg-red-100 text-red-700",
    shipped: "bg-blue-100 text-blue-700",
    processing: "bg-yellow-100 text-yellow-700",
    pending: "bg-orange-100 text-orange-700",
  };

  return (
    <main className="bg-[#f8f8f8] min-h-screen py-10 md:py-16">

      <div className="max-w-6xl mx-auto px-5">

        {/* HEADER */}
        <Link
          href="/account"
          className="inline-flex items-center gap-2 text-sm text-gray-500 hover:text-black mb-8"
        >
          <ArrowLeft size={17} />
          Back to My Account
        </Link>

        <div className="flex flex-col md:flex-row md:items-center justify-between gap-5 mb-9">

          <div>
            <p className="text-sm text-gray-500 font-medium mb-2">
              MY ORDERS / ORDER DETAILS
            </p>

            <h1 className="text-3xl md:text-4xl font-bold">
              Order Details
            </h1>

            <p className="text-gray-500 text-sm mt-3 break-all">
              Order ID: {order.id}
            </p>
          </div>

          <div>
            <span className={`inline-flex px-5 py-2 rounded-full text-sm font-semibold ${statusStyles[normalizedStatus] || "bg-gray-100 text-gray-700"}`}>
              {status}
            </span>
          </div>

        </div>

        {/* ORDER SUCCESS */}
        <section className="bg-white rounded-2xl border p-6 md:p-8 mb-7">

          <div className="flex items-start gap-4">

            <div className="w-12 h-12 rounded-full bg-green-100 flex items-center justify-center shrink-0">
              <CheckCircle2 className="text-green-600" size={25} />
            </div>

            <div>
              <h2 className="font-bold text-xl">
                Your order information
              </h2>

              <p className="text-gray-500 text-sm mt-2">
                Order placed on {formatDate(order.createdAt)}
              </p>
            </div>

          </div>

          <div className="grid sm:grid-cols-2 gap-5 mt-8 pt-6 border-t">

            <div>
              <p className="text-sm text-gray-400">Order Status</p>
              <p className="font-semibold mt-1">{status}</p>
            </div>

            <div>
              <p className="text-sm text-gray-400">Total Items</p>
              <p className="font-semibold mt-1">
                {items.reduce(
                  (sum, item) => sum + (Number(item.quantity) || 0),
                  0
                )}
              </p>
            </div>

          </div>
        </section>

        {/* PRODUCTS */}
        <div className="grid lg:grid-cols-3 gap-7">

          <section className="lg:col-span-2 bg-white border rounded-2xl p-5 md:p-7">

            <div className="flex items-center gap-3 mb-7">
              <ShoppingBag size={21} />

              <h2 className="text-xl font-bold">
                Ordered Products
              </h2>

              <span className="text-sm text-gray-400">
                ({items.length})
              </span>
            </div>

            <div className="flex flex-col divide-y">

              {items.map((item, index) => (

                <div
                  key={item.productId || index}
                  className="py-5 first:pt-0 last:pb-0 flex gap-4"
                >

                  <div className="w-24 h-24 bg-gray-100 rounded-xl overflow-hidden shrink-0">

                    {item.imageURL ? (
                      <img
                        src={item.imageURL}
                        alt={item.title || "Product"}
                        className="w-full h-full object-cover"
                      />
                    ) : (
                      <div className="w-full h-full flex items-center justify-center">
                        <Package className="text-gray-400" />
                      </div>
                    )}

                  </div>

                  <div className="flex-1 min-w-0">

                    <h3 className="font-semibold text-base line-clamp-2">
                      {item.title || "Product"}
                    </h3>

                    <p className="text-sm text-gray-500 mt-2">
                      Quantity: {item.quantity}
                    </p>

                    <p className="text-sm text-gray-500 mt-1">
                      Price: {formatPrice(item.unitPrice)}
                    </p>

                    <p className="font-bold mt-2">
                      {formatPrice(
                        Number(item.unitPrice) *
                        Number(item.quantity)
                      )}
                    </p>

                  </div>

                </div>

              ))}

              {items.length === 0 && (
                <p className="text-gray-500 py-5">
                  No products found in this order.
                </p>
              )}

            </div>

          </section>

          {/* PRICE SUMMARY */}
          <aside className="bg-white border rounded-2xl p-6 h-fit">

            <h2 className="text-xl font-bold mb-7">
              Order Summary
            </h2>

            <div className="space-y-4 text-sm">

              <div className="flex justify-between gap-3">
                <span className="text-gray-500">Subtotal</span>

                <span className="font-medium">
                  {formatPrice(
                    items.reduce(
                      (sum, item) =>
                        sum +
                        (Number(item.unitPrice) || 0) *
                        (Number(item.quantity) || 0),
                      0
                    )
                  )}
                </span>
              </div>

              <div className="flex justify-between">
                <span className="text-gray-500">Items</span>
                <span>{items.length}</span>
              </div>

              <div className="border-t pt-5 flex justify-between items-center">
                <span className="font-bold text-base">
                  Total Amount
                </span>

                <span className="text-xl font-bold">
                  {formatPrice(order.total)}
                </span>
              </div>

            </div>

            <div className="bg-gray-50 rounded-xl p-4 mt-7">
              <div className="flex items-center gap-2">
                <Truck size={19} />
                <p className="font-semibold text-sm">
                  Order Status
                </p>
              </div>

              <p className="text-sm text-gray-500 mt-2">
                Current status: {status}
              </p>
            </div>

          </aside>

        </div>

      </div>
    </main>
  );
}
