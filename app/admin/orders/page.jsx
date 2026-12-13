
"use client";

import { useEffect, useState } from "react";
import toast from "react-hot-toast";

import { useAuth } from "@/context/AuthContext";
import { subscribeSellerOrders } from "@/app/lib/firestore/orders/read";
import { updateOrderStatus } from "@/app/lib/firestore/orders/write";

const ORDER_STATUSES = [
  "Pending",
  "Confirmed",
  "Shipped",
  "Delivered",
  "Cancelled",
];

export default function AdminOrdersPage() {
  const { user } = useAuth();

  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);

  // FETCH ONLY LOGGED-IN SELLER ORDERS
  useEffect(() => {
    if (!user?.uid) {
      setOrders([]);
      setLoading(false);
      return;
    }

    setLoading(true);

    const unsubscribe = subscribeSellerOrders(
      user.uid,
      (data) => {
        setOrders(data);
        setLoading(false);
      },
      (error) => {
        toast.error(error.message);
        setLoading(false);
      }
    );

    return () => unsubscribe();
  }, [user?.uid]);

  // UPDATE INDIVIDUAL PRODUCT STATUS
  const changeStatus = async (order, item, status) => {
    try {
      await updateOrderStatus({
        sellerOrderId: order.id,
        sellerId: user.uid,
        lineId: item.lineId,
        status,
      });

      toast.success("Product status updated.");
    } catch (error) {
      toast.error(error.message || "Unable to update status.");
    }
  };

  const allItems = orders.flatMap((order) => order.items || []);

  const formatDate = (timestamp) => {
    if (!timestamp?.toDate) return "New Order";

    return timestamp.toDate().toLocaleString("en-IN", {
      day: "2-digit",
      month: "short",
      year: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    });
  };

  return (
    <main className="p-5 md:p-8 flex flex-col gap-6">

      {/* HEADER */}
      <div>
        <h1 className="text-2xl font-bold">My Product Orders</h1>

        <p className="text-sm text-gray-500">
          Manage orders for products sold by you.
        </p>
      </div>

      {/* STATISTICS */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-3">

        <StatCard
          title="Total Products"
          value={allItems.length}
        />

        <StatCard
          title="Pending"
          value={allItems.filter((i) => i.status === "Pending").length}
        />

        <StatCard
          title="Shipped"
          value={allItems.filter((i) => i.status === "Shipped").length}
        />

        <StatCard
          title="Delivered"
          value={allItems.filter((i) => i.status === "Delivered").length}
        />

      </div>

      {/* ORDERS */}
      {loading ? (
        <p className="text-gray-500">Loading orders...</p>
      ) : !orders.length ? (
        <div className="border rounded-xl p-6 text-gray-500">
          No orders found for your products.
        </div>
      ) : (
        <div className="flex flex-col gap-5">

          {orders.map((order) => {
            const customer = order.customer || {};
            const items = order.items || [];

            const totalQuantity = items.reduce(
              (sum, item) =>
                sum + Number(item.quantity || 0),
              0
            );

            return (
              <div
                key={order.id}
                className="border rounded-xl bg-white overflow-hidden"
              >

                {/* ORDER HEADER */}
                <div className="p-4 bg-gray-50 border-b flex flex-wrap justify-between gap-3">

                  <div>
                    <h2 className="font-semibold">
                      Order #{order.orderId?.slice(0, 8).toUpperCase()}
                    </h2>

                    <p className="text-xs text-gray-500 mt-1">
                      {formatDate(order.createdAt)}
                    </p>
                  </div>

                  <div className="font-semibold">
                    ₹{Number(order.total || 0).toLocaleString("en-IN")}
                  </div>

                </div>

                <div className="p-4 grid grid-cols-1 lg:grid-cols-3 gap-6">

                  {/* CUSTOMER DETAILS */}
                  <section>
                    <h3 className="font-semibold mb-3">
                      Customer Details
                    </h3>

                    <div className="text-sm flex flex-col gap-2 text-gray-600">

                      <p>
                        <strong>Name:</strong>{" "}
                        {customer.fullName || "N/A"}
                      </p>

                      <p>
                        <strong>Email:</strong>{" "}
                        {customer.email || "N/A"}
                      </p>

                      <p>
                        <strong>Mobile:</strong>{" "}
                        {customer.mobile || "N/A"}
                      </p>

                      <p>
                        <strong>Address:</strong>{" "}
                        {customer.addressLine1 || "N/A"}
                      </p>

                      {customer.addressLine2 && (
                        <p>{customer.addressLine2}</p>
                      )}

                      <p>
                        {customer.city}, {customer.state}
                      </p>

                      <p>
                        <strong>Pincode:</strong>{" "}
                        {customer.pincode || "N/A"}
                      </p>

                      {customer.orderNote && (
                        <p>
                          <strong>Note:</strong>{" "}
                          {customer.orderNote}
                        </p>
                      )}

                    </div>
                  </section>

                  {/* SELLER PRODUCTS ONLY */}
                  <section className="lg:col-span-2">

                    <div className="flex justify-between mb-3">
                      <h3 className="font-semibold">
                        Your Ordered Products
                      </h3>

                      <span className="text-sm text-gray-500">
                        {totalQuantity} Items
                      </span>
                    </div>

                    <div className="flex flex-col gap-3">

                      {items.map((item) => (
                        <div
                          key={item.lineId}
                          className="flex flex-wrap sm:flex-nowrap gap-3 border rounded-lg p-3"
                        >

                          <img
                            src={item.imageURL || "/placeholder.png"}
                            alt={item.title || "Product"}
                            className="w-16 h-16 rounded-lg object-cover bg-gray-100"
                          />

                          <div className="flex-1 min-w-0">

                            <h4 className="font-medium text-sm">
                              {item.title}
                            </h4>

                            <p className="text-xs text-gray-500 mt-1">
                              Product ID: {item.productId}
                            </p>

                            <p className="text-sm mt-1">
                              ₹{Number(item.unitPrice || 0).toLocaleString("en-IN")}
                              {" × "}
                              {item.quantity}
                            </p>

                            <p className="font-semibold text-sm mt-1">
                              ₹{(
                                Number(item.unitPrice || 0) *
                                Number(item.quantity || 0)
                              ).toLocaleString("en-IN")}
                            </p>

                          </div>

                          {/* INDIVIDUAL STATUS */}
                          <div className="flex items-center">
                            <select
                              aria-label={`Status for ${item.title}`}
                              value={item.status || "Pending"}
                              onChange={(e) =>
                                changeStatus(
                                  order,
                                  item,
                                  e.target.value
                                )
                              }
                              className="border rounded-lg p-2 text-sm bg-white"
                            >
                              {ORDER_STATUSES.map((status) => (
                                <option key={status} value={status}>
                                  {status}
                                </option>
                              ))}
                            </select>
                          </div>

                        </div>
                      ))}

                    </div>

                    {/* SELLER TOTAL */}
                    <div className="border-t mt-4 pt-3 flex justify-between">

                      <span className="font-semibold">
                        Your Product Total
                      </span>

                      <span className="font-bold text-lg">
                        ₹{Number(order.total || 0).toLocaleString("en-IN")}
                      </span>

                    </div>

                  </section>

                </div>

                {/* FOOTER */}
                <div className="border-t px-4 py-3 text-xs text-gray-500 flex justify-between flex-wrap gap-2">

                  <span>
                    Customer ID: {order.userId}
                  </span>

                  <span>
                    Products: {items.length}
                  </span>

                </div>

              </div>
            );
          })}

        </div>
      )}

    </main>
  );
}

function StatCard({ title, value }) {
  return (
    <div className="border rounded-xl p-4 bg-white">
      <p className="text-sm text-gray-500">{title}</p>
      <h2 className="text-2xl font-bold mt-1">{value}</h2>
    </div>
  );
}
