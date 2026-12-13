
"use client";

import { useEffect, useState } from "react";
import { collection, doc, onSnapshot, query, setDoc, where,} from "firebase/firestore";
import { updateProfile, signOut } from "firebase/auth";
import { auth, db } from "@/app/lib/firebase";
import { useAuth } from "@/context/AuthContext";
import { Button } from "@heroui/react";
import { useRouter } from "next/navigation";
import toast from "react-hot-toast";

import { User, Mail, Package, ShoppingBag, CheckCircle2, LogOut, Pencil, Save, CalendarDays, ArrowRight, ChefHat, ShieldCheck, X,} from "lucide-react";

export default function AccountPage() {
  const { user } = useAuth();
  const router = useRouter();

  const [orders, setOrders] = useState([]);
  const [name, setName] = useState(user?.displayName || "");
  const [saving, setSaving] = useState(false);
  const [editing, setEditing] = useState(false);

  useEffect(() => {
    if (!user?.uid) return;

    setName(user.displayName || "");

    const ordersQuery = query(
      collection(db, "orders"),
      where("userId", "==", user.uid)
    );

    return onSnapshot(
      ordersQuery,
      (snapshot) => {
        const rows = snapshot.docs.map((item) => ({
          id: item.id,
          ...item.data(),
        }));

        rows.sort(
          (a, b) =>
            (b.createdAt?.seconds || 0) -
            (a.createdAt?.seconds || 0)
        );

        setOrders(rows);
      },
      (error) => toast.error(error.message || "Unable to load orders.")
    );
  }, [user]);

  async function saveProfile(event) {
    event.preventDefault();

    if (!name.trim()) return toast.error("Name is required.");
    if (!auth.currentUser || !user?.uid) return;

    setSaving(true);

    try {
      await updateProfile(auth.currentUser, {
        displayName: name.trim(),
      });

      await setDoc(
        doc(db, "users", user.uid),
        {
          name: name.trim(),
          email: user.email || "",
        },
        { merge: true }
      );

      toast.success("Profile updated successfully.");
      setEditing(false);
    } catch (error) {
      toast.error(error.message || "Unable to update profile.");
    } finally {
      setSaving(false);
    }
  }

  async function handleLogout() {
    try {
      await signOut(auth);
      router.replace("/login");
    } catch (error) {
      toast.error(error.message || "Logout failed.");
    }
  }

  const completedOrders = orders.filter(
    (order) => order.status?.toLowerCase() === "delivered"
  ).length;

  const totalSpent = orders.reduce(
    (total, order) => total + Number(order.total || 0),
    0
  );

  const stats = [
    {
      label: "Total Orders",
      value: orders.length,
      icon: ShoppingBag,
      color: "bg-orange-50 text-orange-600",
    },
    {
      label: "Delivered Orders",
      value: completedOrders,
      icon: CheckCircle2,
      color: "bg-green-50 text-green-600",
    },
    {
      label: "Total Spent",
      value: `₹${totalSpent.toLocaleString("en-IN")}`,
      icon: Package,
      color: "bg-purple-50 text-purple-600",
    },
  ];

  const getStatusStyle = (status) => {
    switch (status?.toLowerCase()) {
      case "delivered":
        return "bg-green-50 text-green-700";
      case "cancelled":
        return "bg-red-50 text-red-700";
      case "shipped":
        return "bg-blue-50 text-blue-700";
      case "processing":
        return "bg-purple-50 text-purple-700";
      default:
        return "bg-amber-50 text-amber-700";
    }
  };

  return (
    <main className="min-h-screen z-0 bg-[#f8f9fb] px-4 py-8 md:px-8">

      <div className="mx-auto max-w-6xl">

        {/* Header */}
        <div className="mb-8 flex flex-wrap items-center justify-between gap-4">

          <div>
            <p className="mb-2 text-xs font-bold tracking-widest text-orange-500">
              MY ACCOUNT / PROFILE
            </p>

            <h1 className="text-3xl font-bold tracking-tight text-gray-900">
              My Account
            </h1>

            <p className="mt-2 text-sm text-gray-500">
              Manage your profile and keep track of your orders.
            </p>
          </div>

          <Button
            variant="bordered"
            onPress={handleLogout}
            className="rounded-xl border-red-200 text-red-500 hover:bg-red-50"
          >
            <LogOut size={17} />
            Logout
          </Button>

        </div>

        {/* Profile Card */}
        <section className="overflow-hidden rounded-3xl border border-gray-100 bg-white shadow-sm">

          <div className="h-36 bg-gradient-to-r from-orange-400 via-orange-500 to-amber-400 relative">
            <div className="absolute right-8 top-7 opacity-20">
              <ChefHat size={100} color="white" />
            </div>
          </div>

          <div className="relative px-6 pb-7 md:px-9">

            <div className="-mt-14 flex flex-wrap items-end justify-between gap-4">

              <div className="flex h-28 w-28 items-center justify-center overflow-hidden rounded-full border-4 border-white bg-orange-100 text-4xl font-bold text-orange-600 shadow-md">
                {user?.photoURL ? (
                  <img
                    src={user.photoURL}
                    alt="Profile"
                    className="h-full w-full object-cover"
                  />
                ) : (
                  (name?.trim()?.charAt(0) || "U").toUpperCase()
                )}
              </div>

              <button
                onClick={() => setEditing(!editing)}
                className="flex items-center gap-2 rounded-xl bg-orange-500 px-5 py-3 text-sm font-semibold text-white transition hover:bg-orange-600"
              >
                {editing ? <X size={17} /> : <Pencil size={17} />}
                {editing ? "Cancel" : "Edit Profile"}
              </button>

            </div>

            <div className="mt-4">
              <h2 className="text-2xl font-bold text-gray-900">
                {user?.displayName || name || "User"}
              </h2>

              <p className="mt-1 text-gray-500">
                Welcome back! Happy shopping.
              </p>

              <div className="mt-4 flex flex-wrap gap-4 text-sm text-gray-500">

                <span className="flex items-center gap-2">
                  <Mail size={16} />
                  {user?.email || "No email available"}
                </span>

                <span className="flex items-center gap-2">
                  <ShieldCheck size={16} className="text-green-500" />
                  Account Active
                </span>

              </div>
            </div>

          </div>
        </section>

        {/* Statistics */}
        <section className="mt-7 grid grid-cols-1 gap-4 sm:grid-cols-3">

          {stats.map((item) => {
            const Icon = item.icon;

            return (
              <div
                key={item.label}
                className="rounded-2xl border border-gray-100 bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-md"
              >
                <div className="flex items-center justify-between">

                  <div>
                    <p className="text-sm font-medium text-gray-500">
                      {item.label}
                    </p>

                    <h3 className="mt-2 text-2xl font-bold text-gray-900">
                      {item.value}
                    </h3>
                  </div>

                  <div className={`rounded-xl p-3 ${item.color}`}>
                    <Icon size={25} />
                  </div>

                </div>
              </div>
            );
          })}

        </section>

        {/* Main Content */}
        <section className="mt-8 grid grid-cols-1 gap-7 lg:grid-cols-3">

          {/* Profile Details */}
          <div className="rounded-2xl border border-gray-100 bg-white p-6 shadow-sm lg:col-span-1">

            <div className="mb-6">
              <h3 className="text-xl font-bold text-gray-900">
                Profile Details
              </h3>

              <p className="mt-1 text-sm text-gray-500">
                Your personal information
              </p>
            </div>

            <form onSubmit={saveProfile} className="space-y-5">

              <div>
                <label className="mb-2 block text-sm font-semibold text-gray-700">
                  Full Name
                </label>

                <div className="flex items-center gap-3 rounded-xl border border-gray-200 px-4 py-3 focus-within:border-orange-400">
                  <User size={18} className="text-gray-400" />

                  <input
                    value={name}
                    disabled={!editing}
                    onChange={(e) => setName(e.target.value)}
                    className="w-full bg-transparent text-sm text-gray-800 outline-none disabled:text-gray-500"
                    placeholder="Enter your name"
                  />
                </div>
              </div>

              <div>
                <label className="mb-2 block text-sm font-semibold text-gray-700">
                  Email Address
                </label>

                <div className="flex items-center gap-3 rounded-xl border border-gray-200 bg-gray-50 px-4 py-3">
                  <Mail size={18} className="text-gray-400" />

                  <input
                    value={user?.email || ""}
                    readOnly
                    className="w-full bg-transparent text-sm text-gray-500 outline-none"
                  />
                </div>
              </div>

              {editing && (
                <Button
                  type="submit"
                  isLoading={saving}
                  isDisabled={saving}
                  className="w-full rounded-xl bg-orange-500 font-semibold text-white hover:bg-orange-600"
                >
                  <Save size={17} />
                  Save Changes
                </Button>
              )}

            </form>

            <div className="mt-7 rounded-xl bg-orange-50 p-4">
              <div className="flex items-center gap-2 text-orange-600">
                <ShieldCheck size={19} />
                <p className="text-sm font-semibold">Your account is secure</p>
              </div>

              <p className="mt-2 text-xs leading-5 text-gray-500">
                Your account information is securely managed through Firebase.
              </p>
            </div>

          </div>

          {/* Orders */}
          <div className="rounded-2xl border border-gray-100 bg-white p-6 shadow-sm lg:col-span-2">

            <div className="mb-6 flex flex-wrap items-center justify-between gap-3">

              <div>
                <h3 className="text-xl font-bold text-gray-900">
                  My Orders
                </h3>

                <p className="mt-1 text-sm text-gray-500">
                  Track your recent purchases
                </p>
              </div>

              <span className="rounded-full bg-orange-50 px-3 py-1.5 text-xs font-semibold text-orange-600">
                {orders.length} Orders
              </span>

            </div>

            {!orders.length ? (

              <div className="flex flex-col items-center justify-center rounded-2xl border border-dashed border-gray-200 px-5 py-14 text-center">

                <div className="mb-4 rounded-full bg-orange-50 p-5 text-orange-500">
                  <ShoppingBag size={32} />
                </div>

                <h4 className="text-lg font-bold text-gray-800">
                  No orders yet!
                </h4>

                <p className="mt-2 max-w-xs text-sm text-gray-500">
                  You haven't placed any orders yet. Start exploring and find something you love.
                </p>

                <button
                  onClick={() => router.push("/")}
                  className="mt-5 flex items-center gap-2 rounded-xl bg-orange-500 px-5 py-3 text-sm font-semibold text-white hover:bg-orange-600"
                >
                  Start Shopping <ArrowRight size={17} />
                </button>

              </div>

            ) : (

              <div className="space-y-4">

                {orders.map((order) => (

                  <article
                    key={order.id}
                    className="rounded-2xl border border-gray-100 p-4 transition hover:border-orange-200 hover:shadow-sm md:p-5"
                  >

                    {/* Order Header */}
                    <div className="flex flex-wrap items-center justify-between gap-3">

                      <div>
                        <p className="font-bold text-gray-900">
                          Order #{order.id.slice(0, 8).toUpperCase()}
                        </p>

                        <p className="mt-1 flex items-center gap-1.5 text-xs text-gray-500">
                          <CalendarDays size={14} />
                          {order.createdAt?.toDate?.().toLocaleString?.() || "Recently placed"}
                        </p>
                      </div>

                      <span
                        className={`rounded-full px-3 py-1.5 text-xs font-semibold ${getStatusStyle(order.status)}`}
                      >
                        {order.status || "Pending"}
                      </span>

                    </div>

                    <div className="my-4 border-t border-gray-100" />

                    {/* Order Items */}
                    <div className="space-y-3">

                      {(order.items || []).map((item, index) => (

                        <div
                          key={`${item.productId}-${index}`}
                          className="flex items-center gap-3"
                        >

                          <img
                            src={item.imageURL || "/file.svg"}
                            alt={item.title || "Product"}
                            className="h-14 w-14 rounded-xl bg-gray-50 object-cover"
                          />

                          <div className="min-w-0 flex-1">
                            <p className="truncate text-sm font-semibold text-gray-800">
                              {item.title}
                            </p>

                            <p className="mt-1 text-xs text-gray-500">
                              Quantity: {item.quantity}
                            </p>
                          </div>

                          <p className="text-sm font-semibold text-gray-800">
                            ₹{(
                              Number(item.unitPrice || 0) *
                              Number(item.quantity || 0)
                            ).toLocaleString("en-IN")}
                          </p>

                        </div>

                      ))}

                    </div>

                    <div className="my-4 border-t border-gray-100" />

                    {/* Order Footer */}
                    <div className="flex items-center justify-between">

                      <span className="text-sm font-medium text-gray-500">
                        Order Total
                      </span>

                      <span className="text-lg font-bold text-orange-600">
                        ₹{Number(order.total || 0).toLocaleString("en-IN")}
                      </span>

                    </div>

                  </article>

                ))}

              </div>

            )}

          </div>

        </section>

        {/* Footer */}
        <footer className="mt-8 rounded-2xl bg-orange-50 p-6 text-center">

          <ChefHat size={30} className="mx-auto mb-2 text-orange-500" />

          <h3 className="font-bold text-gray-900">
            Thank you for shopping with us!
          </h3>

          <p className="mt-1 text-sm text-gray-500">
            We appreciate your trust and support.
          </p>

        </footer>

      </div>

    </main>
  );
}
