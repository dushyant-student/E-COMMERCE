
"use client";

import { useEffect, useState } from "react";
import { collection, onSnapshot, query, where, doc, getDoc,} from "firebase/firestore";
import { db } from "@/app/lib/firebase";
import { useAuth } from "@/context/AuthContext";


export default function AdminCustomersPage() {
  const { user } = useAuth();

  const [customers, setCustomers] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!user?.uid) {
      setCustomers([]);
      setLoading(false);
      return;
    }

    setLoading(true);

    const q = query(
      collection(db, "sellerOrders"),
      where("sellerId", "==", user.uid)
    );

    const unsubscribe = onSnapshot(
      q,
      async (snapshot) => {
        try {
          // Unique customer userIds
          const userIds = [
            ...new Set(
              snapshot.docs
                .map((item) => item.data().userId)
                .filter(Boolean)
            ),
          ];

          // Fetch customer details
          const customerData = await Promise.all(
            userIds.map(async (userId) => {
              const userSnap = await getDoc(doc(db, "users", userId));

              if (!userSnap.exists()) return null;

              const data = userSnap.data();

              return {
                id: userSnap.id,
                name: data.name || "",
                email: data.email || "",
                favorites: data.favorites || [],
                carts: data.carts || [],
              };
            })
          );

          setCustomers(customerData.filter(Boolean));
        } catch (error) {
          console.error("Customers fetch error:", error);
          setCustomers([]);
        } finally {
          setLoading(false);
        }
      },
      (error) => {
        console.error(error);
        setLoading(false);
      }
    );

    return () => unsubscribe();
  }, [user?.uid]);

  return (
    <main className="p-5 md:p-8 flex flex-col gap-5">
      <h1 className="text-2xl font-bold">Customers</h1>

      {loading ? (
        <p>Loading customers...</p>
      ) : !customers.length ? (
        <p className="border rounded-xl p-6 text-gray-500">
          No customers found.
        </p>
      ) : (
        <div className="overflow-x-auto border rounded-xl">
          <table className="w-full text-sm">
            <thead className="bg-gray-50">
              <tr>
                <th className="p-3 text-left">Name</th>
                <th className="p-3 text-left">Email</th>
                <th className="p-3 text-left">Favorites</th>
                <th className="p-3 text-left">Cart items</th>
              </tr>
            </thead>

            <tbody>
              {customers.map((customer) => (
                <tr key={customer.id} className="border-t">
                  <td className="p-3">
                    {customer.name || "—"}
                  </td>

                  <td className="p-3">
                    {customer.email || "—"}
                  </td>

                  <td className="p-3">
                    {customer.favorites.length}
                  </td>

                  <td className="p-3">
                    {customer.carts.length}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </main>
  );
}
